import { Receipt, Plus } from "lucide-react";

export default function PermitsPage() {
  return (
    <div className="p-4 max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Micro-Permits</h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl text-sm font-bold">
          <Plus className="w-4 h-4" />
          New Permit
        </button>
      </div>

      <div className="bg-emerald-600 rounded-2xl p-6 text-white mb-6">
        <p className="text-emerald-100 text-sm mb-1">Weekly Active Permits</p>
        <p className="text-3xl font-bold">1,420</p>
        <div className="flex gap-4 mt-4 text-xs font-bold">
          <span className="bg-white/20 px-2 py-1 rounded">Daily: 840</span>
          <span className="bg-white/20 px-2 py-1 rounded">Weekly: 580</span>
        </div>
      </div>

      <h3 className="font-semibold text-slate-900 mb-4">Nudge Status</h3>
      <div className="space-y-3">
        {[
          { name: "Sarah's Grocery", status: "Sent", time: "10m ago", type: "SMS Nudge" },
          { name: "Maina Hardware", status: "Paid", time: "1h ago", type: "Renewal" },
        ].map((item) => (
          <div key={item.name} className="bg-white p-4 rounded-xl border border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-slate-100 rounded-lg">
                <Receipt className="w-5 h-5 text-slate-600" />
              </div>
              <div>
                <p className="font-bold text-slate-900 text-sm">{item.name}</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase">{item.type}</p>
              </div>
            </div>
            <div className="text-right">
              <p className={`text-xs font-bold ${item.status === 'Paid' ? 'text-emerald-600' : 'text-blue-600'}`}>{item.status}</p>
              <p className="text-[10px] text-slate-400">{item.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
