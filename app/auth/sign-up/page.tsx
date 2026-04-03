import { SignUp } from "@clerk/nextjs";
import { Radar } from "lucide-react";

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center">
              <Radar className="w-4 h-4 text-cyan-400" />
            </div>
            <span className="font-bold text-gray-900 text-lg">Federal RFP Radar</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Start your free 14-day trial</h1>
          <p className="text-gray-600 mt-2 text-sm">No credit card required. Cancel anytime.</p>
        </div>
        <SignUp />
      </div>
    </div>
  );
}
