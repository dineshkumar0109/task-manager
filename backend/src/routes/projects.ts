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
      projects: true,
      memberships: { include: { project: true } },
    },
  });

  const owned = user?.projects || [];
  const joined = user?.memberships.map((m: any) => m.project) || [];
  res.json({ owned, joined });
});

router.post(
  "/",
  requireRole("ADMIN"),
  body("name").isLength({ min: 3 }),
  body("description").isLength({ min: 5 }),
  async (req: AuthRequest, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const userId = req.user?.id!;
    const { name, description } = req.body;
    const project = await prisma.project.create({
      data: { name, description, ownerId: userId },
    });
    res.status(201).json(project);
  }
);

router.post(
  "/:projectId/members",
  requireRole("ADMIN"),
  body("userId").isString().notEmpty(),
  async (req: AuthRequest, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { projectId } = req.params;
    const { userId } = req.body;
    const project = await prisma.project.findUnique({ where: { id: projectId } });
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    const member = await prisma.projectMember.upsert({
      where: { projectId_userId: { projectId, userId } },
      update: {},
      create: { projectId, userId },
    });
    res.json(member);
  }
);

export default router;
