import { AlertTriangle, CheckCircle } from "lucide-react";

export default function WastePage() {
  return (
    <div className="p-4 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Mazingira Tracker</h1>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-orange-50 p-4 rounded-xl border border-orange-100">
          <AlertTriangle className="w-6 h-6 text-orange-600 mb-2" />
          <p className="text-2xl font-bold text-orange-900">08</p>
          <p className="text-xs text-orange-700">Open Reports</p>
        </div>
        <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
          <CheckCircle className="w-6 h-6 text-emerald-600 mb-2" />
          <p className="text-2xl font-bold text-emerald-900">24</p>
          <p className="text-xs text-emerald-700">Cleared Today</p>
        </div>
      </div>

      <h3 className="font-semibold text-slate-900 mb-4">Recent Reports</h3>
      <div className="space-y-4">
        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded">Illegal Dumping</span>
            <span className="text-xs text-slate-400">2 mins ago</span>
          </div>
          <p className="text-sm text-slate-700 mb-2">Large debris blocking drainage near Daraja Mbili Market.</p>
          <button className="w-full py-2 bg-slate-900 text-white text-sm font-medium rounded-lg">Assign Truck</button>
        </div>
      </div>
    </div>
  );
}
