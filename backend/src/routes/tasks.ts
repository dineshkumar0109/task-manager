import { Router } from "express";
import { body, validationResult } from "express-validator";
import prisma from "../prisma.js";
import { authenticate, AuthRequest, requireRole } from "../middleware/auth.js";

const router = Router();
router.use(authenticate);

router.get("/", async (req: AuthRequest, res) => {
  const userId = req.user?.id!;
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      tasks: { include: { project: true, assignee: true } },
      memberships: { include: { project: true } },
    },
  });

  const assigned = user?.tasks || [];
  const projects = user?.memberships.map((m: any) => m.project) || [];
  const projectTasks = await prisma.task.findMany({
    where: { projectId: { in: projects.map((p: any) => p.id) } },
    include: { assignee: true, project: true },
  });

  res.json({ assigned, projectTasks });
});

router.post(
  "/",
  requireRole("ADMIN"),
  body("projectId").isString().notEmpty(),
  body("title").isLength({ min: 3 }),
  body("description").optional().isString(),
  body("assigneeId").optional().isString(),
  body("dueDate").optional().isISO8601(),
  async (req: AuthRequest, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const userId = req.user?.id!;
    const { projectId, title, description, assigneeId, dueDate } = req.body;

    const task = await prisma.task.create({
      data: {
        title,
        description,
        projectId,
        assigneeId: assigneeId || null,
        dueDate: dueDate ? new Date(dueDate) : null,
        createdById: userId,
      },
      include: { assignee: true, project: true },
    });

    res.status(201).json(task);
  }
);

router.patch(
  "/:taskId",
  body("status").optional().isIn(["TODO", "IN_PROGRESS", "DONE"]),
  body("assigneeId").optional().isString(),
  async (req: AuthRequest, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { taskId } = req.params;
    const { status, assigneeId } = req.body;
    const task = await prisma.task.findUnique({ where: { id: taskId } });
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    const updates: any = {};
    if (status) updates.status = status;
    if (assigneeId !== undefined) updates.assigneeId = assigneeId || null;

    const updated = await prisma.task.update({
      where: { id: taskId },
      data: updates,
      include: { assignee: true, project: true },
    });
    res.json(updated);
  }
);

export default router;
