import "../styles/tailwind.css";
import { AuthProvider } from "../components/AuthProvider";

export const metadata = {
  title: "PrimeTrade Task Dashboard",
  description: "Demo UI for auth, roles, and task CRUD",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen gradient-bg text-slate-100">
        <AuthProvider>
          <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-4 py-6 md:py-10">
            <header className="mb-8 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-600 text-sm font-bold shadow-lg shadow-indigo-600/40">
                  PT
                </div>
                <div>
                  <h1 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-300">
                    PrimeTrade
                  </h1>
                  <p className="text-[11px] text-slate-500">
                    Auth + RBAC + Task API demo
                  </p>
                </div>
              </div>
              <div className="hidden text-[11px] text-slate-500 md:flex md:flex-col md:items-end">
                <span className="badge mb-1 bg-emerald-600/20 text-emerald-200">
                  Live playground
                </span>
                <span>Next.js · Express · MongoDB · JWT</span>
              </div>
            </header>
            <main className="flex-1">{children}</main>
            <footer className="mt-8 text-xs text-slate-500">
              Demo app for scalable REST API with authentication, role-based
              access control, and task management.
            </footer>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}

