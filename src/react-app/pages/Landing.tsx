import { Link } from "react-router";
import { Shield, ArrowRight } from "lucide-react";

export default function LandingPage() {
  const counties = [
    { name: "Kisii County", slug: "kisii", desc: "The Land of Bananas & Soapstone" },
    { name: "Murang'a County", slug: "muranga", desc: "The Heartland of Agriculture" },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
      <div className="text-center mb-12">
        <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Shield className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl font-black text-slate-900 mb-2 tracking-tight">CivicFlow</h1>
        <p className="text-slate-500 max-w-xs mx-auto">Select your county to access the Urban Management portal.</p>
      </div>

      <div className="w-full max-w-sm space-y-4">
        {counties.map((county) => (
          <Link
            key={county.slug}
            to={`/${county.slug}/login`}
            className="group block p-6 bg-slate-50 border border-slate-100 rounded-3xl hover:border-emerald-500 hover:bg-emerald-50/30 transition-all active:scale-[0.98]"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                  {county.name}
                </h3>
                <p className="text-sm text-slate-500">{county.desc}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center border border-slate-100 group-hover:bg-emerald-600 group-hover:text-white transition-all shadow-sm">
                <ArrowRight className="w-5 h-5" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      <footer className="mt-16 text-xs text-slate-300 font-medium">
        POWERED BY CIVICFLOW URBAN ENGINE v1.0
      </footer>
    </div>
  );
}
