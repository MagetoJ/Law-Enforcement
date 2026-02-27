import { Home, ScanLine, FileText, User } from "lucide-react";
import { Link, useLocation, useParams } from "react-router";

export default function BottomNav() {
  const location = useLocation();
  const { countySlug } = useParams();
  
  const navItems = [
    { path: `/${countySlug}`, icon: Home, label: "Home" },
    { path: `/${countySlug}/scan`, icon: ScanLine, label: "Scan" },
    { path: `/${countySlug}/tickets`, icon: FileText, label: "Tickets" },
    { path: `/${countySlug}/profile`, icon: User, label: "Profile" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 safe-area-bottom z-50">
      <div className="grid grid-cols-4 max-w-2xl mx-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center py-3 transition-colors ${
                isActive
                  ? "text-emerald-600"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              <Icon className="w-6 h-6 mb-1" strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
