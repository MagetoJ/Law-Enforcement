import { BrowserRouter as Router, Routes, Route, Navigate, useParams } from "react-router";
import BottomNav from "@/react-app/components/BottomNav";
import HomePage from "@/react-app/pages/Home";
import ScanPage from "@/react-app/pages/Scan";
import TicketsPage from "@/react-app/pages/Tickets";
import ProfilePage from "@/react-app/pages/Profile";
import MatatuPage from "@/react-app/pages/Matatu";
import WastePage from "@/react-app/pages/Waste";
import LeaderboardPage from "@/react-app/pages/Leaderboard";
import HeatmapPage from "@/react-app/pages/Heatmap";
import PermitsPage from "@/react-app/pages/Permits";
import LoginPage from "@/react-app/pages/Login";
import LandingPage from "@/react-app/pages/Landing";

function CountyLayout() {
  const { countySlug } = useParams();
  const countyId = localStorage.getItem("countyId");
  
  // Basic Auth/Tenant check
  if (!countyId) {
    return <Navigate to={`/${countySlug}/login`} replace />;
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="scan" element={<ScanPage />} />
        <Route path="tickets" element={<TicketsPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="matatu" element={<MatatuPage />} />
        <Route path="waste" element={<WastePage />} />
        <Route path="leaderboard" element={<LeaderboardPage />} />
        <Route path="heatmap" element={<HeatmapPage />} />
        <Route path="permits" element={<PermitsPage />} />
      </Routes>
      <BottomNav />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/:countySlug/login" element={<LoginPage />} />
        <Route path="/:countySlug/*" element={<CountyLayout />} />
      </Routes>
    </Router>
  );
}
