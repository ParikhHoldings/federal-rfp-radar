import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Radar, Target, Bell, FileSearch, Settings, ArrowRight, TrendingUp } from "lucide-react";

export default async function Dashboard() {
  const { userId } = await auth();
  if (!userId) redirect("/auth/sign-in");

  const user = await currentUser();
  const firstName = user?.firstName || "there";

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center">
              <Radar className="w-4 h-4 text-cyan-400" />
            </div>
            <span className="font-bold text-gray-900">Federal RFP Radar</span>
          </div>
          <nav className="flex items-center gap-5 text-sm">
            <Link href="/opportunities" className="text-gray-600 hover:text-gray-900 flex items-center gap-1">
              <FileSearch className="w-4 h-4" /> Opportunities
            </Link>
            <Link href="/alerts" className="text-gray-600 hover:text-gray-900 flex items-center gap-1">
              <Bell className="w-4 h-4" /> Alerts
            </Link>
            <Link href="/profile" className="text-gray-600 hover:text-gray-900 flex items-center gap-1">
              <Settings className="w-4 h-4" /> Profile
            </Link>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-10">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Welcome, {firstName}</h1>
          <p className="text-gray-600 mt-1">Your federal opportunity feed.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {[
            { label: "New Today", desc: "Scored opportunities", icon: <Target className="w-5 h-5" />, href: "/opportunities", color: "bg-slate-800 text-white" },
            { label: "Opportunities", desc: "Browse all matches", icon: <FileSearch className="w-5 h-5" />, href: "/opportunities", color: "bg-white border border-gray-200" },
            { label: "Alert Settings", desc: "Email digest config", icon: <Bell className="w-5 h-5" />, href: "/alerts", color: "bg-white border border-gray-200" },
            { label: "My Profile", desc: "NAICS + certifications", icon: <Settings className="w-5 h-5" />, href: "/profile", color: "bg-white border border-gray-200" },
          ].map((a) => (
            <Link key={a.label} href={a.href}
              className={`p-5 rounded-xl flex items-start gap-3 hover:shadow-md transition-shadow ${a.color}`}>
              <div className={`mt-0.5 ${a.color.includes("slate-8") ? "text-cyan-400" : "text-slate-700"}`}>{a.icon}</div>
              <div>
                <div className={`font-semibold text-sm ${a.color.includes("slate-8") ? "text-white" : "text-gray-900"}`}>{a.label}</div>
                <div className={`text-xs mt-0.5 ${a.color.includes("slate-8") ? "text-slate-400" : "text-gray-500"}`}>{a.desc}</div>
              </div>
            </Link>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-6 mb-10">
          {[
            { label: "New Opportunities", value: "0", sub: "Today", icon: <Target className="w-5 h-5 text-cyan-600" /> },
            { label: "High-Score Matches", value: "0", sub: "Score 70+", icon: <TrendingUp className="w-5 h-5 text-green-600" /> },
            { label: "Tracked Opportunities", value: "0", sub: "In pipeline", icon: <FileSearch className="w-5 h-5 text-blue-600" /> },
          ].map((s) => (
            <div key={s.label} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-gray-500">{s.label}</span>
                {s.icon}
              </div>
              <div className="text-3xl font-bold text-gray-900">{s.value}</div>
              <div className="text-xs text-gray-400 mt-1">{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Setup CTA */}
        <div className="bg-slate-900 rounded-2xl p-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex-1">
              <h2 className="text-xl font-bold text-white mb-2">Set up your contractor profile to get matched</h2>
              <p className="text-slate-400 text-sm">Add your NAICS codes, certifications, and bid range. We&apos;ll start scoring opportunities for you daily.</p>
            </div>
            <Link href="/profile"
              className="shrink-0 inline-flex items-center gap-2 bg-cyan-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-cyan-400 transition-colors">
              Set Up Profile
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
