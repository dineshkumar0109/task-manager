import React, { useEffect, useMemo, useState } from "react";
import { createProject, createTask, fetchProjects, fetchTasks, updateTask, addProjectMember } from "../services/api";
import type { User } from "../App";

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

export default function Dashboard({ user, onLogout }: DashboardProps) {
  const [projects, setProjects] = useState<any[]>([]);
  const [tasksData, setTasksData] = useState<any>({ assigned: [], projectTasks: [] });
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [taskTitle, setTaskTitle] = useState("");
  const [taskProject, setTaskProject] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [assigneeId, setAssigneeId] = useState("");
  const [memberId, setMemberId] = useState("");

  const loadAll = async () => {
    const [projectData, taskData] = await Promise.all([fetchProjects(), fetchTasks()]);
    setProjects(projectData.owned.concat(projectData.joined));
    setTasksData(taskData);
  };

  useEffect(() => {
    loadAll();
  }, []);

  const overdueTasks = useMemo(() => {
    return tasksData.projectTasks.filter((task: any) => task.dueDate && new Date(task.dueDate) < new Date() && task.status !== "DONE");
  }, [tasksData]);

  const handleProjectCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    await createProject({ name, description });
    setName("");
    setDescription("");
    loadAll();
  };

  const handleTaskCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    await createTask({ projectId: taskProject, title: taskTitle, description: taskDescription, assigneeId: assigneeId || undefined, dueDate: dueDate || undefined });
    setTaskTitle("");
    setTaskDescription("");
    setDueDate("");
    setAssigneeId("");
    loadAll();
  };

  const handleAssignMember = async (projectId: string) => {
    if (!memberId) return;
    await addProjectMember(projectId, memberId);
    setMemberId("");
    loadAll();
  };

  const handleStatusChange = async (taskId: string, status: string) => {
    await updateTask(taskId, { status });
    loadAll();
  };

  return (
    <div className="dashboard-page">
      <header className="topbar">
        <div>
          <h1>Team Tasks</h1>
          <p>Welcome, {user.name} ({user.role})</p>
        </div>
        <button onClick={onLogout}>Logout</button>
      </header>

      <section className="panels">
        <article className="panel card">
          <h2>Projects</h2>
          <ul>
            {projects.map((project) => (
              <li key={project.id}>
                <strong>{project.name}</strong>
                <p>{project.description}</p>
              </li>
            ))}
          </ul>
        </article>

        <article className="panel card">
          <h2>Tasks</h2>
          <div className="task-grid">
            <div>
              <h3>Assigned to me</h3>
              {tasksData.assigned.map((task: any) => (
                <div key={task.id} className="task-card">
                  <p>{task.title}</p>
                  <small>{task.project.name}</small>
                  <span>{task.status}</span>
                </div>
              ))}
            </div>
            <div>
              <h3>Project tasks</h3>
              {tasksData.projectTasks.map((task: any) => (
                <div key={task.id} className="task-card">
                  <p>{task.title}</p>
                  <small>{task.project.name}</small>
                  <span>{task.status}</span>
                  <select value={task.status} onChange={(e) => handleStatusChange(task.id, e.target.value)}>
                    <option value="TODO">TODO</option>
                    <option value="IN_PROGRESS">IN_PROGRESS</option>
                    <option value="DONE">DONE</option>
                  </select>
                </div>
              ))}
            </div>
            <div>
              <h3>Overdue</h3>
              {overdueTasks.length ? overdueTasks.map((task: any) => (
                <div key={task.id} className="task-card overdue">
                  <p>{task.title}</p>
                  <small>{task.project.name}</small>
                  <span>{new Date(task.dueDate).toLocaleDateString()}</span>
                </div>
              )) : <p>No overdue tasks.</p>}
            </div>
          </div>
        </article>
      </section>

      {user.role === "ADMIN" && (
        <section className="forms">
          <div className="card">
            <h2>Create project</h2>
            <form onSubmit={handleProjectCreate}>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Project name" required />
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" required />
              <button type="submit">Create</button>
            </form>
          </div>

          <div className="card">
            <h2>Create task</h2>
            <form onSubmit={handleTaskCreate}>
              <select value={taskProject} onChange={(e) => setTaskProject(e.target.value)} required>
                <option value="">Select project</option>
                {projects.map((project) => (
                  <option key={project.id} value={project.id}>{project.name}</option>
                ))}
              </select>
              <input value={taskTitle} onChange={(e) => setTaskTitle(e.target.value)} placeholder="Task title" required />
              <textarea value={taskDescription} onChange={(e) => setTaskDescription(e.target.value)} placeholder="Task description" />
              <input value={assigneeId} onChange={(e) => setAssigneeId(e.target.value)} placeholder="Member userId (optional)" />
              <input value={dueDate} onChange={(e) => setDueDate(e.target.value)} type="date" />
              <button type="submit">Create task</button>
            </form>
          </div>

          <div className="card">
            <h2>Assign member</h2>
            <form onSubmit={(e) => { e.preventDefault(); if (taskProject) handleAssignMember(taskProject); }}>
              <select value={taskProject} onChange={(e) => setTaskProject(e.target.value)} required>
                <option value="">Select project</option>
                {projects.map((project) => (
                  <option key={project.id} value={project.id}>{project.name}</option>
                ))}
              </select>
              <input value={memberId} onChange={(e) => setMemberId(e.target.value)} placeholder="Member userId" required />
              <button type="submit">Assign</button>
            </form>
          </div>
        </section>
      )}
    </div>
  );
}
