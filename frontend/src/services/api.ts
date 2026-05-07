const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000/api";

function getToken() {
  return localStorage.getItem("team-task-token") || "";
}

function getHeaders() {
  const token = getToken();
  return {
    "Content-Type": "application/json",
    Authorization: token ? `Bearer ${token}` : "",
  };
}

async function request(path: string, options: RequestInit = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: { ...getHeaders(), ...options.headers },
  });
  const data = await response.json();
  if (!response.ok) {
    throw data;
  }
  return data;
}

export async function login(credentials: { email: string; password: string }) {
  return request("/auth/login", { method: "POST", body: JSON.stringify(credentials) });
}

export async function signup(payload: { name: string; email: string; password: string; role: string }) {
  return request("/auth/signup", { method: "POST", body: JSON.stringify(payload) });
}

export async function fetchProjects() {
  return request("/projects");
}

export async function createProject(payload: { name: string; description: string }) {
  return request("/projects", { method: "POST", body: JSON.stringify(payload) });
}

export async function addProjectMember(projectId: string, userId: string) {
  return request(`/projects/${projectId}/members`, { method: "POST", body: JSON.stringify({ userId }) });
}

export async function fetchTasks() {
  return request("/tasks");
}

export async function createTask(payload: { projectId: string; title: string; description?: string; assigneeId?: string; dueDate?: string }) {
  return request("/tasks", { method: "POST", body: JSON.stringify(payload) });
}

export async function updateTask(taskId: string, payload: { status?: string; assigneeId?: string }) {
  return request(`/tasks/${taskId}`, { method: "PATCH", body: JSON.stringify(payload) });
}

export async function getCurrentUser() {
  const stored = localStorage.getItem("team-task-user");
  return stored ? JSON.parse(stored) : null;
}

export function setToken(token: string) {
  localStorage.setItem("team-task-token", token);
}
