import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useMemo, useState } from "react";
import { createProject, createTask, fetchProjects, fetchTasks, updateTask, addProjectMember } from "../services/api";
export default function Dashboard({ user, onLogout }) {
    const [projects, setProjects] = useState([]);
    const [tasksData, setTasksData] = useState({ assigned: [], projectTasks: [] });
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
        return tasksData.projectTasks.filter((task) => task.dueDate && new Date(task.dueDate) < new Date() && task.status !== "DONE");
    }, [tasksData]);
    const handleProjectCreate = async (e) => {
        e.preventDefault();
        await createProject({ name, description });
        setName("");
        setDescription("");
        loadAll();
    };
    const handleTaskCreate = async (e) => {
        e.preventDefault();
        await createTask({ projectId: taskProject, title: taskTitle, description: taskDescription, assigneeId: assigneeId || undefined, dueDate: dueDate || undefined });
        setTaskTitle("");
        setTaskDescription("");
        setDueDate("");
        setAssigneeId("");
        loadAll();
    };
    const handleAssignMember = async (projectId) => {
        if (!memberId)
            return;
        await addProjectMember(projectId, memberId);
        setMemberId("");
        loadAll();
    };
    const handleStatusChange = async (taskId, status) => {
        await updateTask(taskId, { status });
        loadAll();
    };
    return (_jsxs("div", { className: "dashboard-page", children: [_jsxs("header", { className: "topbar", children: [_jsxs("div", { children: [_jsx("h1", { children: "Team Tasks" }), _jsxs("p", { children: ["Welcome, ", user.name, " (", user.role, ")"] })] }), _jsx("button", { onClick: onLogout, children: "Logout" })] }), _jsxs("section", { className: "panels", children: [_jsxs("article", { className: "panel card", children: [_jsx("h2", { children: "Projects" }), _jsx("ul", { children: projects.map((project) => (_jsxs("li", { children: [_jsx("strong", { children: project.name }), _jsx("p", { children: project.description })] }, project.id))) })] }), _jsxs("article", { className: "panel card", children: [_jsx("h2", { children: "Tasks" }), _jsxs("div", { className: "task-grid", children: [_jsxs("div", { children: [_jsx("h3", { children: "Assigned to me" }), tasksData.assigned.map((task) => (_jsxs("div", { className: "task-card", children: [_jsx("p", { children: task.title }), _jsx("small", { children: task.project.name }), _jsx("span", { children: task.status })] }, task.id)))] }), _jsxs("div", { children: [_jsx("h3", { children: "Project tasks" }), tasksData.projectTasks.map((task) => (_jsxs("div", { className: "task-card", children: [_jsx("p", { children: task.title }), _jsx("small", { children: task.project.name }), _jsx("span", { children: task.status }), _jsxs("select", { value: task.status, onChange: (e) => handleStatusChange(task.id, e.target.value), children: [_jsx("option", { value: "TODO", children: "TODO" }), _jsx("option", { value: "IN_PROGRESS", children: "IN_PROGRESS" }), _jsx("option", { value: "DONE", children: "DONE" })] })] }, task.id)))] }), _jsxs("div", { children: [_jsx("h3", { children: "Overdue" }), overdueTasks.length ? overdueTasks.map((task) => (_jsxs("div", { className: "task-card overdue", children: [_jsx("p", { children: task.title }), _jsx("small", { children: task.project.name }), _jsx("span", { children: new Date(task.dueDate).toLocaleDateString() })] }, task.id))) : _jsx("p", { children: "No overdue tasks." })] })] })] })] }), user.role === "ADMIN" && (_jsxs("section", { className: "forms", children: [_jsxs("div", { className: "card", children: [_jsx("h2", { children: "Create project" }), _jsxs("form", { onSubmit: handleProjectCreate, children: [_jsx("input", { value: name, onChange: (e) => setName(e.target.value), placeholder: "Project name", required: true }), _jsx("textarea", { value: description, onChange: (e) => setDescription(e.target.value), placeholder: "Description", required: true }), _jsx("button", { type: "submit", children: "Create" })] })] }), _jsxs("div", { className: "card", children: [_jsx("h2", { children: "Create task" }), _jsxs("form", { onSubmit: handleTaskCreate, children: [_jsxs("select", { value: taskProject, onChange: (e) => setTaskProject(e.target.value), required: true, children: [_jsx("option", { value: "", children: "Select project" }), projects.map((project) => (_jsx("option", { value: project.id, children: project.name }, project.id)))] }), _jsx("input", { value: taskTitle, onChange: (e) => setTaskTitle(e.target.value), placeholder: "Task title", required: true }), _jsx("textarea", { value: taskDescription, onChange: (e) => setTaskDescription(e.target.value), placeholder: "Task description" }), _jsx("input", { value: assigneeId, onChange: (e) => setAssigneeId(e.target.value), placeholder: "Member userId (optional)" }), _jsx("input", { value: dueDate, onChange: (e) => setDueDate(e.target.value), type: "date" }), _jsx("button", { type: "submit", children: "Create task" })] })] }), _jsxs("div", { className: "card", children: [_jsx("h2", { children: "Assign member" }), _jsxs("form", { onSubmit: (e) => { e.preventDefault(); if (taskProject)
                                    handleAssignMember(taskProject); }, children: [_jsxs("select", { value: taskProject, onChange: (e) => setTaskProject(e.target.value), required: true, children: [_jsx("option", { value: "", children: "Select project" }), projects.map((project) => (_jsx("option", { value: project.id, children: project.name }, project.id)))] }), _jsx("input", { value: memberId, onChange: (e) => setMemberId(e.target.value), placeholder: "Member userId", required: true }), _jsx("button", { type: "submit", children: "Assign" })] })] })] }))] }));
}
