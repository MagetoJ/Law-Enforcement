import { Map as MapIcon, ShieldAlert, Target } from "lucide-react";

export default function HeatmapPage() {
  return (
    <div className="p-4 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">AI Dispatch Heatmap</h1>

      <div className="bg-slate-200 aspect-[4/3] rounded-2xl mb-6 flex items-center justify-center border-2 border-dashed border-slate-300 relative overflow-hidden">
        <MapIcon className="w-12 h-12 text-slate-400" />
        <div className="absolute top-1/4 left-1/3 w-16 h-16 bg-red-500/30 rounded-full blur-xl" />
        <div className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-red-600/40 rounded-full blur-2xl" />
        <div className="absolute top-1/2 left-1/2 w-12 h-12 bg-emerald-500/20 rounded-full blur-lg" />
        <p className="absolute bottom-4 left-4 text-xs font-bold text-slate-600 bg-white/80 px-2 py-1 rounded">Interactive Map View</p>
      </div>

      <div className="space-y-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-start gap-4">
          <div className="p-2 bg-red-100 rounded-lg">
            <ShieldAlert className="w-5 h-5 text-red-600" />
          </div>
          <div>
            <p className="font-bold text-slate-900">High Risk: Daraja Mbili</p>
            <p className="text-xs text-slate-500">Low permit renewal detected in this zone. Recommend 4 additional officers.</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-start gap-4">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Target className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <p className="font-bold text-slate-900">Optimized Patrol Route</p>
            <p className="text-xs text-slate-500">Route AI-09 reduces travel time by 15% across sub-counties.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
