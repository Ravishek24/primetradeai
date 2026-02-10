"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../components/AuthProvider";
import {
  setAuthToken,
  fetchTasks,
  createTask,
  updateTask,
  deleteTask,
  fetchMe,
} from "../../lib/api";

export default function DashboardPage() {
  const { user, token, isAuthenticated, loading, clearSession, saveSession } = useAuth();
  const router = useRouter();
  const [tasks, setTasks] = useState([]);
  const [taskForm, setTaskForm] = useState({ title: "", description: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.replace("/login");
      return;
    }
    if (token) {
      setAuthToken(token);
      bootstrap();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, loading, isAuthenticated]);

  const bootstrap = async () => {
    try {
      setError("");
      const [meRes, tasksRes] = await Promise.all([fetchMe(), fetchTasks()]);
      if (meRes.data?.user) {
        saveSession(meRes.data.user, token);
      }
      setTasks(tasksRes.data.tasks || []);
    } catch (err) {
      const status = err.response?.status;
      if (status === 401) {
        clearSession();
      } else {
        setError("Failed to load dashboard data");
      }
    }
  };

  const handleTaskChange = (e) => {
    setTaskForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    setInfo("");
    try {
      const { data } = await createTask(taskForm);
      setTasks((prev) => [data.task, ...prev]);
      setTaskForm({ title: "", description: "" });
      setInfo("Task created successfully");
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.response?.data?.errors?.[0]?.msg ||
        "Failed to create task";
      setError(message);
    } finally {
      setBusy(false);
    }
  };

  const handleToggleStatus = async (task) => {
    const nextStatus = task.status === "completed" ? "pending" : "completed";
    try {
      const { data } = await updateTask(task._id, { status: nextStatus });
      setTasks((prev) => prev.map((t) => (t._id === task._id ? data.task : t)));
    } catch (err) {
      const message = err.response?.data?.message || "Failed to update task";
      setError(message);
    }
  };

  const handleDelete = async (task) => {
    try {
      await deleteTask(task._id);
      setTasks((prev) => prev.filter((t) => t._id !== task._id));
    } catch (err) {
      const message = err.response?.data?.message || "Failed to delete task";
      setError(message);
    }
  };

  if (loading) {
    return <p className="text-sm text-slate-300">Loading session...</p>;
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-indigo-400">
            Dashboard
          </p>
          <h2 className="text-2xl font-semibold tracking-tight">
            Welcome, {user?.name || "user"}
          </h2>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span className="pill bg-slate-950/60">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Authenticated
            </span>
            <span className="pill bg-slate-950/60">
              Role: <span className="font-mono text-slate-100">{user?.role}</span>
            </span>
          </div>
        </div>
        <button
          onClick={clearSession}
          className="inline-flex items-center justify-center rounded-md border border-red-500/70 bg-red-500/10 px-3 py-1.5 text-xs font-medium text-red-200 hover:bg-red-500/20 transition"
        >
          Log out
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-[2fr,3fr]">
        <div className="card">
          <h3 className="mb-3 text-sm font-semibold tracking-tight">
            Create a task
          </h3>

          {error && (
            <div className="mb-3 rounded-md border border-red-500/60 bg-red-500/10 px-3 py-2 text-xs text-red-200">
              {error}
            </div>
          )}

          {info && (
            <div className="mb-3 rounded-md border border-emerald-500/60 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-200">
              {info}
            </div>
          )}

          <form onSubmit={handleCreateTask} className="space-y-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">
                Title
              </label>
              <input
                className="input"
                name="title"
                value={taskForm.title}
                onChange={handleTaskChange}
                placeholder="Draft API design document"
                required
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">
                Description
              </label>
              <textarea
                className="input min-h-[80px]"
                name="description"
                value={taskForm.description}
                onChange={handleTaskChange}
                placeholder="Optional context for this task"
              />
            </div>
            <button type="submit" className="btn-primary w-full" disabled={busy}>
              {busy ? "Creating..." : "Add task"}
            </button>
          </form>
        </div>

        <div className="card">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold tracking-tight">Your tasks</h3>
            <span className="text-xs text-slate-400">
              {tasks.length} {tasks.length === 1 ? "item" : "items"}
            </span>
          </div>

          {tasks.length === 0 ? (
            <p className="text-xs text-slate-400">
              No tasks yet. Use the form on the left to create your first task.
            </p>
          ) : (
            <ul className="space-y-2">
              {tasks.map((task) => (
                <li
                  key={task._id}
                  className="flex items-start justify-between rounded-md border border-slate-800 bg-slate-950/40 px-3 py-2 text-xs"
                >
                  <div>
                    <p className="font-medium text-slate-100">{task.title}</p>
                    {task.description && (
                      <p className="mt-0.5 text-[11px] text-slate-400">
                        {task.description}
                      </p>
                    )}
                    <p className="mt-1 text-[11px] text-slate-500">
                      Status:{" "}
                      <span className="font-mono text-slate-300">
                        {task.status}
                      </span>
                    </p>
                  </div>
                  <div className="ml-3 flex flex-col items-end gap-1">
                    <button
                      onClick={() => handleToggleStatus(task)}
                      className="rounded-md border border-emerald-500/70 px-2 py-1 text-[11px] text-emerald-200 hover:bg-emerald-500/10"
                    >
                      {task.status === "completed" ? "Mark pending" : "Mark done"}
                    </button>
                    <button
                      onClick={() => handleDelete(task)}
                      className="rounded-md border border-red-500/70 px-2 py-1 text-[11px] text-red-200 hover:bg-red-500/10"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

