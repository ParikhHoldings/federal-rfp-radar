import Link from "next/link";
import { CheckCircle, Radar, Bell, Target, TrendingUp, ArrowRight, FileSearch, BarChart3, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="border-b border-gray-100 bg-white sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center">
              <Radar className="w-4 h-4 text-cyan-400" />
            </div>
            <span className="font-bold text-gray-900 text-lg">Federal RFP Radar</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <Link href="#features" className="text-gray-600 hover:text-gray-900 text-sm">Features</Link>
            <Link href="#pricing" className="text-gray-600 hover:text-gray-900 text-sm">Pricing</Link>
            <Link href="/auth/sign-in" className="text-gray-600 hover:text-gray-900 text-sm">Sign In</Link>
            <Link href="/auth/sign-up" className="bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-900 transition-colors">
              Start Free Trial
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-24 px-4 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-cyan-900/50 text-cyan-400 border border-cyan-800 px-3 py-1 rounded-full text-sm font-medium mb-6">
            <Zap className="w-4 h-4" />
            AI-scored alerts. Built for small contractors.
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6 text-balance leading-tight">
            Stop missing<br />
            <span className="text-cyan-400">government contracts</span>
          </h1>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            SAM.gov alerts are a firehose of noise. GovWin costs $5,000/year. Federal RFP Radar scans every federal opportunity, scores them by fit and win probability, and delivers only what matters — for $49/month.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/auth/sign-up"
              className="bg-cyan-500 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-cyan-400 transition-colors flex items-center gap-2 justify-center"
            >
              Start 14-Day Free Trial
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="#pricing"
              className="border border-slate-600 text-slate-300 px-8 py-4 rounded-xl text-lg font-semibold hover:border-slate-500 hover:text-white transition-colors"
            >
              See Pricing
            </Link>
          </div>
          <p className="text-sm text-slate-500 mt-4">No credit card required · Cancel anytime</p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-8 bg-slate-800 border-y border-slate-700">
        <div className="max-w-6xl mx-auto px-4 flex flex-wrap items-center justify-center gap-8 text-center">
          {[
            { value: "300K+", label: "Small contractors" },
            { value: "$5,000/yr", label: "What GovWin charges" },
            { value: "$49/mo", label: "What we charge" },
            { value: "Daily", label: "Opportunity alerts" },
          ].map((s, i) => (
            <div key={i}>
              <div className="text-2xl font-bold text-cyan-400">{s.value}</div>
              <div className="text-sm text-slate-400">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Problem */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">SAM.gov is free. It&apos;s also useless.</h2>
          <p className="text-gray-600 text-center mb-12">300+ new opportunities posted daily. No scoring. No filtering beyond NAICS codes. You&apos;d need a full-time analyst to make sense of it.</p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="border-2 border-red-100 rounded-2xl p-6 bg-red-50">
              <h3 className="font-bold text-gray-900 mb-4">❌ The old way</h3>
              <ul className="space-y-3 text-sm text-gray-700">
                {[
                  "Log into SAM.gov every morning",
                  "Wade through 300+ new postings",
                  "Manually filter by NAICS code (still 50+ results)",
                  "Research each one — is the budget right? Timeline feasible?",
                  "Discover the deadline was yesterday",
                  "Miss a $200K contract because you checked Tuesday not Monday",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-red-400 mt-0.5">✗</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-2 border-green-100 rounded-2xl p-6 bg-green-50">
              <h3 className="font-bold text-gray-900 mb-4">✅ Federal RFP Radar</h3>
              <ul className="space-y-3 text-sm text-gray-700">
                {[
                  "Set your NAICS codes, past performance, and bid range once",
                  "AI scans SAM.gov, GSA, and agency portals daily",
                  "Each opportunity scored 0-100 on fit + win probability",
                  "Top 5-10 opportunities emailed to you every morning",
                  "One-click to view full RFP details",
                  "Never miss a relevant contract again",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-green-500 mt-0.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Built for small contractors who can&apos;t afford enterprise tools</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <FileSearch className="w-6 h-6 text-cyan-600" />,
                title: "Daily Opportunity Scan",
                desc: "Automated daily scan of SAM.gov, GSA schedules, and individual agency portals. Never manually log in again.",
              },
              {
                icon: <Target className="w-6 h-6 text-cyan-600" />,
                title: "AI Scoring (0-100)",
                desc: "Each opportunity scored on: budget fit, timeline, experience match, set-aside status, and estimated win probability.",
              },
              {
                icon: <Bell className="w-6 h-6 text-cyan-600" />,
                title: "Daily Digest Email",
                desc: "Top 5-10 opportunities delivered to your inbox every morning. Score, agency, deadline, and AI summary in one glance.",
              },
              {
                icon: <BarChart3 className="w-6 h-6 text-cyan-600" />,
                title: "Opportunity Dashboard",
                desc: "Filter by score, set-aside type (8(a), SDVOSB, HUBZone, WOSB), agency, contract value, and deadline.",
              },
              {
                icon: <TrendingUp className="w-6 h-6 text-cyan-600" />,
                title: "Win Probability Analysis",
                desc: "AI estimates win probability based on incumbent status, small business set-asides, past award patterns, and your experience.",
              },
              {
                icon: <Radar className="w-6 h-6 text-cyan-600" />,
                title: "Profile-Based Matching",
                desc: "Set your NAICS codes, certifications (8(a), SDVOSB, etc.), past performance, and bid range. We filter to your wheelhouse.",
              },
            ].map((f) => (
              <div key={f.title} className="p-6 bg-white border border-gray-100 rounded-xl hover:shadow-sm transition-shadow">
                <div className="mb-4">{f.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-600 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Built for small government contractors</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: "🏗️", title: "Construction & Engineering", desc: "SBA-registered firms doing $500K-5M in federal work. Bidding on GSA, Army Corps, DoT." },
              { icon: "💻", title: "IT & Cybersecurity", desc: "Small IT firms chasing CISA, DoD, GSA IT Schedule 70 opportunities. NAICS 541511-541519." },
              { icon: "🔬", title: "Research & Consulting", desc: "Consulting firms targeting NIH, DoE, EPA, and other agencies with SBIR/STTR + BAA contracts." },
            ].map((t) => (
              <div key={t.title} className="bg-gray-50 p-6 rounded-xl border border-gray-100 text-center">
                <div className="text-4xl mb-3">{t.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{t.title}</h3>
                <p className="text-gray-600 text-sm">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Simple Pricing</h2>
          <p className="text-gray-600 mb-12">Less than 1% of what GovWin charges. More relevant results.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Starter",
                price: "$49",
                period: "per month",
                features: ["10 NAICS codes", "Daily digest email", "Opportunity scoring", "7-day alert history", "SAM.gov only"],
                cta: "Start Free Trial",
                highlighted: false,
              },
              {
                name: "Pro",
                price: "$99",
                period: "per month",
                features: ["Unlimited NAICS codes", "Real-time alerts", "All federal sources", "30-day history + archive", "Win probability analysis", "Set-aside filtering", "CSV export"],
                cta: "Start Free Trial",
                highlighted: true,
              },
              {
                name: "Team",
                price: "$249",
                period: "per month",
                features: ["Everything in Pro", "Up to 5 team members", "Shared pipeline tracking", "BD notes on each RFP", "Dedicated onboarding"],
                cta: "Contact Sales",
                highlighted: false,
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`p-8 rounded-2xl border ${
                  plan.highlighted
                    ? "border-cyan-500 bg-slate-900 shadow-lg scale-105"
                    : "border-gray-200 bg-white"
                }`}
              >
                <div className={`text-sm font-semibold mb-2 ${plan.highlighted ? "text-cyan-400" : "text-gray-500"}`}>{plan.name}</div>
                <div className={`text-4xl font-bold mb-1 ${plan.highlighted ? "text-white" : "text-gray-900"}`}>{plan.price}</div>
                <div className={`text-sm mb-6 ${plan.highlighted ? "text-slate-400" : "text-gray-500"}`}>{plan.period}</div>
                <ul className="space-y-3 mb-8 text-left">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle className={`w-4 h-4 shrink-0 mt-0.5 ${plan.highlighted ? "text-cyan-500" : "text-green-500"}`} />
                      <span className={`text-sm ${plan.highlighted ? "text-slate-300" : "text-gray-600"}`}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/auth/sign-up"
                  className={`block text-center py-3 rounded-xl font-semibold transition-colors ${
                    plan.highlighted
                      ? "bg-cyan-500 text-white hover:bg-cyan-400"
                      : "bg-gray-900 text-white hover:bg-gray-800"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-6">14-day free trial on all plans · No credit card required</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">FAQ</h2>
          <div className="space-y-5">
            {[
              { q: "What data sources do you scan?", a: "SAM.gov (the primary federal procurement database), GSA eBuy, individual major agency procurement portals (DoD, DHS, HHS, DoE, DoT, EPA, etc.). Pro plan includes additional sources updated in real-time." },
              { q: "How is the score calculated?", a: "Each opportunity is scored 0-100 by AI based on: budget fit to your bid range (25pts), timeline feasibility (20pts), NAICS and technical fit (25pts), set-aside alignment with your certifications (15pts), and estimated win probability based on agency patterns (15pts)." },
              { q: "Does this replace my BD person?", a: "No — it replaces their manual research time so they can focus on capture and proposal writing. The tool discovers and prioritizes; your team still writes the proposals." },
              { q: "Do I need a specific SAM.gov registration?", a: "No. Federal RFP Radar works for any registered small business. Your certifications (8(a), SDVOSB, WOSB, HUBZone) improve your score for set-aside opportunities." },
              { q: "How is this different from GovWin?", a: "GovWin costs $5,000-15,000/year and is built for mid-market contractors. We're $49-99/month and built specifically for small contractors doing $500K-5M in federal work who can't afford enterprise pricing." },
            ].map((item, i) => (
              <div key={i} className="bg-gray-50 p-6 rounded-xl">
                <h3 className="font-semibold text-gray-900 mb-2">{item.q}</h3>
                <p className="text-gray-600 text-sm">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-slate-900">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-3">Stop missing federal contracts</h2>
          <p className="text-slate-400 mb-8">14-day free trial. No credit card required.</p>
          <Link
            href="/auth/sign-up"
            className="inline-flex items-center gap-2 bg-cyan-500 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-cyan-400 transition-colors"
          >
            Start Free Trial
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-500 py-10 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-slate-800 rounded flex items-center justify-center">
              <Radar className="w-3 h-3 text-cyan-400" />
            </div>
            <span className="text-white font-semibold">Federal RFP Radar</span>
          </div>
          <div className="flex gap-6 text-sm">
            <Link href="#features" className="hover:text-white">Features</Link>
            <Link href="#pricing" className="hover:text-white">Pricing</Link>
            <Link href="/auth/sign-up" className="hover:text-white">Start Free</Link>
          </div>
          <div className="text-sm">© 2026 Federal RFP Radar. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
