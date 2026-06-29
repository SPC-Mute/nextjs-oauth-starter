import { redirect } from "next/navigation"
import { auth } from "@/auth"
import { UserCard } from "@/components/UserCard"
import { signOutAction } from "@/app/login/actions"

export default async function DashboardPage() {
  const session = await auth()

  if (!session?.user) {
    redirect("/login")
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Top nav */}
      <header className="border-b border-slate-700/50 bg-slate-900/60 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
              </svg>
            </div>
            <span className="text-white font-semibold text-sm">OAuth Starter</span>
          </div>
          <nav className="flex items-center gap-1">
            <a
              href="/dashboard"
              className="text-slate-300 hover:text-white text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-slate-700/50 transition-colors"
            >
              Dashboard
            </a>
            <a
              href="/profile"
              className="text-slate-400 hover:text-white text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-slate-700/50 transition-colors"
            >
              Profile
            </a>
            <form action={signOutAction} className="ml-2">
              <button
                type="submit"
                className="text-sm font-medium px-4 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-white transition-colors"
              >
                Sign out
              </button>
            </form>
          </nav>
        </div>
      </header>

      {/* Main content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Welcome heading */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-white">
            Welcome back, {session.user.name?.split(" ")[0] ?? "there"} 👋
          </h1>
          <p className="text-slate-400 mt-1">You are authenticated via OAuth. Here is your account info.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* User card */}
          <UserCard
            name={session.user.name}
            email={session.user.email}
            image={session.user.image}
            id={session.user.id}
          />

          {/* Session info */}
          <div className="bg-slate-800/60 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 shadow-xl">
            <h2 className="text-white font-semibold mb-4 flex items-center gap-2">
              <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              Session Details
            </h2>
            <dl className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-slate-700/50">
                <dt className="text-slate-400 text-sm">Status</dt>
                <dd className="flex items-center gap-1.5 text-sm">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="text-emerald-400 font-medium">Active</span>
                </dd>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-700/50">
                <dt className="text-slate-400 text-sm">User ID</dt>
                <dd className="text-white text-sm font-mono text-right max-w-[180px] truncate">
                  {session.user.id ?? "N/A"}
                </dd>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-700/50">
                <dt className="text-slate-400 text-sm">Email</dt>
                <dd className="text-white text-sm truncate max-w-[180px]">{session.user.email}</dd>
              </div>
              <div className="flex justify-between items-center py-2">
                <dt className="text-slate-400 text-sm">Auth Provider</dt>
                <dd className="text-white text-sm">OAuth 2.0</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Quick actions */}
        <div className="mt-8 bg-slate-800/40 border border-slate-700/40 rounded-2xl p-6">
          <h2 className="text-white font-semibold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "View Profile", href: "/profile", icon: "👤" },
              { label: "Settings", href: "#", icon: "⚙️" },
              { label: "Security", href: "#", icon: "🔒" },
              { label: "Help", href: "#", icon: "💬" },
            ].map((action) => (
              <a
                key={action.label}
                href={action.href}
                className="flex flex-col items-center gap-2 p-4 rounded-xl bg-slate-700/40 hover:bg-slate-700/70 border border-slate-600/30 hover:border-slate-500/50 transition-all text-center group"
              >
                <span className="text-2xl">{action.icon}</span>
                <span className="text-slate-300 text-sm font-medium group-hover:text-white transition-colors">
                  {action.label}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
