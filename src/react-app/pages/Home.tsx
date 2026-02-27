import { useState } from "react";
import { useParams, Link } from "react-router";
import { TrendingUp, Shield, Clock, Truck, Bus, Trophy, Map, Receipt } from "lucide-react";

export default function HomePage() {
  const { countySlug } = useParams();
  const [onDuty, setOnDuty] = useState(false);
  
  const countyName = countySlug === "kisii" ? "Kisii County" : 
                    countySlug === "muranga" ? "Murang'a County" : "County Dashboard";

  const todayRevenue = 45600;
  const targetRevenue = 80000;
  const revenuePercentage = (todayRevenue / targetRevenue) * 100;

  const modules = [
    { name: "Matatu", icon: Bus, color: "bg-blue-100 text-blue-600", path: `/${countySlug}/matatu` },
    { name: "Waste", icon: Truck, color: "bg-orange-100 text-orange-600", path: `/${countySlug}/waste` },
    { name: "Leaderboard", icon: Trophy, color: "bg-yellow-100 text-yellow-600", path: `/${countySlug}/leaderboard` },
    { name: "Heatmap", icon: Map, color: "bg-purple-100 text-purple-600", path: `/${countySlug}/heatmap` },
    { name: "Micro-Permit", icon: Receipt, color: "bg-pink-100 text-pink-600", path: `/${countySlug}/permits` },
  ];

  return (
    <div className="p-4 max-w-2xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">{countyName}</h1>
        <p className="text-sm text-slate-600 mt-1">Urban Management Dashboard</p>
      </div>

      {/* Duty Status Card */}
      <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-2xl shadow-lg p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-white font-semibold text-lg">Duty Status</h2>
              <p className="text-emerald-100 text-sm">
                {onDuty ? "Active Patrol" : "Off Duty"}
              </p>
            </div>
          </div>
          <button
            onClick={() => setOnDuty(!onDuty)}
            className={`relative w-16 h-8 rounded-full transition-colors ${
              onDuty ? "bg-white" : "bg-white/30"
            }`}
          >
            <div
              className={`absolute top-1 left-1 w-6 h-6 rounded-full transition-transform ${
                onDuty ? "translate-x-8 bg-emerald-600" : "bg-white"
              }`}
            />
          </button>
        </div>
        
        {onDuty && (
          <div className="flex items-center gap-2 text-white/90 text-sm">
            <Clock className="w-4 h-4" />
            <span>Started at 8:00 AM</span>
          </div>
        )}
      </div>

      {/* Revenue Collection Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-emerald-600" />
          </div>
          <h2 className="text-lg font-semibold text-slate-900">
            Today's Revenue
          </h2>
        </div>

        <div className="mb-4">
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-3xl font-bold text-slate-900">
              KES {todayRevenue.toLocaleString()}
            </span>
          </div>
          <p className="text-sm text-slate-600">
            Target: KES {targetRevenue.toLocaleString()}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="relative">
          <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(revenuePercentage, 100)}%` }}
            />
          </div>
          <div className="flex justify-between items-center mt-2">
            <span className="text-sm font-medium text-emerald-600">
              {revenuePercentage.toFixed(0)}% of target
            </span>
            <span className="text-sm text-slate-500">
              {(targetRevenue - todayRevenue).toLocaleString()} remaining
            </span>
          </div>
        </div>
      </div>

      {/* Urban Management Modules */}
      <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 px-1">
        Urban Management
      </h3>
      <div className="grid grid-cols-3 gap-4 mb-6">
        {modules.map((m) => (
          <Link 
            key={m.name}
            to={m.path}
            className="flex flex-col items-center gap-2 p-3 bg-white rounded-xl border border-slate-100 shadow-sm hover:border-emerald-200 transition-colors"
          >
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${m.color}`}>
              <m.icon className="w-6 h-6" />
            </div>
            <span className="text-xs font-semibold text-slate-700">{m.name}</span>
          </Link>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
          <p className="text-sm text-slate-600 mb-1">Tickets Issued</p>
          <p className="text-2xl font-bold text-slate-900">12</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
          <p className="text-sm text-slate-600 mb-1">Scans Today</p>
          <p className="text-2xl font-bold text-slate-900">28</p>
        </div>
      </div>
    </div>
  );
}
