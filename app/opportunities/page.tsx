import Link from "next/link";
import { Radar, FileSearch } from "lucide-react";

export default function OpportunitiesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 flex items-center gap-4 h-16">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center">
              <Radar className="w-4 h-4 text-cyan-400" />
            </div>
            <span className="font-bold text-gray-900">Federal RFP Radar</span>
          </Link>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Opportunities</h1>
        <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
          <FileSearch className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Opportunity feed coming in Phase 2</h2>
          <p className="text-gray-600 text-sm max-w-sm mx-auto">AI-scored SAM.gov opportunities, filterable by score, agency, set-aside, and deadline. Building soon.</p>
        </div>
      </main>
    </div>
  );
}
