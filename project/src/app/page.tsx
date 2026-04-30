import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-50 text-zinc-900 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-3xl rounded-3xl border border-zinc-200 bg-white p-10 shadow-sm">
        <h1 className="text-3xl font-semibold">Role-Based Dashboard Application</h1>
        <p className="mt-4 text-zinc-700">
          This project uses Next.js route handlers and MongoDB to implement role-based access control for Super Admin,
          Admin, and User dashboards.
        </p>
        <div className="mt-8 space-y-4">
          <p className="text-zinc-600">
            Start by signing in and then use the role-specific dashboard to manage accounts or personal items.
          </p>
          <Link
            href="/login"
            className="inline-flex rounded-xl bg-slate-900 px-6 py-3 text-white hover:bg-slate-700"
          >
            Go to Login
          </Link>
        </div>
      </div>
    </main>
  );
}
