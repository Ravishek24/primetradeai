"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../components/AuthProvider";

export default function HomePage() {
  const { isAuthenticated, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [isAuthenticated, loading, router]);

  return (
    <div className="grid h-full items-center gap-10 md:grid-cols-[1.6fr,1.2fr]">
      <div className="space-y-5">
        <p className="pill w-max bg-slate-900/90">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Scalable REST API playground
        </p>
        <div>
          <h2 className="mb-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Build, secure, and test your APIs visually.
          </h2>
          <p className="max-w-xl text-sm text-slate-300">
            Register, log in, and manage tasks against a real backend powered by
            JWT authentication, role-based access control, and MongoDB.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/register" className="btn-primary">
            Get started — free
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center justify-center rounded-md border border-slate-700 bg-slate-900/60 px-4 py-2 text-sm font-medium text-slate-100 hover:bg-slate-900/90 transition"
          >
            I already have an account
          </Link>
        </div>
        <div className="mt-4 grid gap-3 text-xs text-slate-400 sm:grid-cols-3">
          <div className="rounded-lg border border-slate-800/80 bg-slate-950/50 p-3">
            <p className="mb-1 font-medium text-slate-100">Authentication</p>
            <p>JWT, password hashing, and protected routes wired up.</p>
          </div>
          <div className="rounded-lg border border-slate-800/80 bg-slate-950/50 p-3">
            <p className="mb-1 font-medium text-slate-100">Role-based access</p>
            <p>Admin vs user permissions baked into the API.</p>
          </div>
          <div className="rounded-lg border border-slate-800/80 bg-slate-950/50 p-3">
            <p className="mb-1 font-medium text-slate-100">Task dashboard</p>
            <p>CRUD actions with live status and error reporting.</p>
          </div>
        </div>
      </div>

      <div className="card relative overflow-hidden">
        <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-indigo-500/30 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-24 w-24 rounded-full bg-emerald-500/10 blur-2xl" />
        <div className="relative space-y-4 text-sm">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-400">
            Live API session
          </p>
          <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3 font-mono text-[11px] leading-relaxed text-slate-300">
            <p>
              <span className="text-emerald-400">POST</span>{" "}
              <span>/api/v1/auth/login</span>
            </p>
            <p className="text-slate-500">
              200 — token issued · role: <span className="text-emerald-300">user</span>
            </p>
            <p className="mt-2">
              <span className="text-emerald-400">GET</span>{" "}
              <span>/api/v1/tasks</span>
            </p>
            <p className="text-slate-500">
              200 — <span className="text-emerald-300">3</span> tasks loaded
            </p>
          </div>
          <p className="text-xs text-slate-400">
            Connect Postman/Thunder Client or use this UI to explore the same
            APIs under real authentication.
          </p>
        </div>
      </div>
    </div>
  );
}

