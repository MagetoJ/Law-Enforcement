import { Trophy } from "lucide-react";

export default function LeaderboardPage() {
  const officers = [
    { name: "Officer Kamau", points: 1250, rank: 1, county: "Murang'a" },
    { name: "Officer Nyabuto", points: 1180, rank: 2, county: "Kisii" },
    { name: "Officer Moraa", points: 950, rank: 3, county: "Kisii" },
  ];

  return (
    <div className="p-4 max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-100 rounded-full mb-4">
          <Trophy className="w-8 h-8 text-yellow-600" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Officer Leaderboard</h1>
        <p className="text-sm text-slate-500">Based on Professionalism & Integrity</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        {officers.map((officer, i) => (
          <div key={officer.name} className={`p-4 flex items-center justify-between ${i !== officers.length - 1 ? 'border-bottom border-slate-100' : ''}`}>
            <div className="flex items-center gap-4">
              <span className={`w-8 h-8 flex items-center justify-center font-bold rounded-full ${i === 0 ? 'bg-yellow-100 text-yellow-700' : 'text-slate-400'}`}>
                {officer.rank}
              </span>
              <div>
                <p className="font-bold text-slate-900">{officer.name}</p>
                <p className="text-xs text-slate-500">{officer.county} County</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-bold text-emerald-600">{officer.points}</p>
              <p className="text-[10px] text-slate-400 uppercase font-bold">Points</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
