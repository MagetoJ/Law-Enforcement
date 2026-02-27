import { useState } from "react";
import { Shield, Phone, Mail, MapPin, Calendar, LogOut, Settings, CheckCircle, Globe } from "lucide-react";

export default function ProfilePage() {
  const [language, setLanguage] = useState<"en" | "sw">("en");

  const officer = {
    name: "Jane Wanjiku Kamau",
    id: "OFF-2024-0847",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    phone: "+254 712 345 678",
    email: "j.kamau@county.go.ke",
    station: "Kisii Town Central",
    joinDate: "15/03/2023",
    verified: true,
  };

  const stats = [
    { label: "Tickets Issued", value: "247" },
    { label: "Revenue Collected", value: "KES 2.4M" },
    { label: "Days Active", value: "642" },
  ];

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "sw" : "en");
  };

  const text = {
    en: {
      profile: "Officer Profile",
      verifiedBadge: "Verified Officer",
      officerId: "Officer ID",
      contactInfo: "Contact Information",
      stationInfo: "Station Information",
      station: "Station",
      memberSince: "Member Since",
      performance: "Performance",
      settings: "Settings",
      language: "Language",
      english: "English",
      swahili: "Swahili",
      logout: "Logout",
    },
    sw: {
      profile: "Wasifu wa Afisa",
      verifiedBadge: "Afisa Aliyethibitishwa",
      officerId: "Nambari ya Afisa",
      contactInfo: "Mawasiliano",
      stationInfo: "Habari za Kituo",
      station: "Kituo",
      memberSince: "Mwanachama Tangu",
      performance: "Utendaji",
      settings: "Mipangilio",
      language: "Lugha",
      english: "Kiingereza",
      swahili: "Kiswahili",
      logout: "Toka",
    },
  };

  const t = text[language];

  return (
    <div className="p-4 max-w-2xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">{t.profile}</h1>
        <p className="text-sm text-slate-600 mt-1">{officer.id}</p>
      </div>

      {/* Verification Card */}
      <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-3xl shadow-xl p-6 mb-6 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full translate-y-1/2 -translate-x-1/2" />
        </div>

        <div className="relative">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Shield className="w-6 h-6 text-white" />
              <span className="text-white font-semibold">CivicFlow ID</span>
            </div>
            {officer.verified && (
              <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                <CheckCircle className="w-4 h-4 text-white" />
                <span className="text-xs text-white font-medium">{t.verifiedBadge}</span>
              </div>
            )}
          </div>

          {/* Officer Info */}
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-2xl overflow-hidden border-4 border-white/30 shadow-lg flex-shrink-0">
              <img
                src={officer.photo}
                alt={officer.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white mb-1">{officer.name}</h2>
              <p className="text-emerald-100 text-sm">{t.officerId}: {officer.id}</p>
            </div>
          </div>

          {/* QR Code Placeholder */}
          <div className="mt-6 bg-white rounded-xl p-4 flex items-center justify-center">
            <div className="w-24 h-24 bg-slate-900 rounded-lg flex items-center justify-center">
              <div className="text-xs text-white text-center">
                <Shield className="w-8 h-8 mx-auto mb-1" />
                QR CODE
              </div>
            </div>
          </div>

          <p className="text-center text-emerald-100 text-xs mt-3">
            Show this card to citizens for verification
          </p>
        </div>
      </div>

      {/* Contact Information */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-6">
        <h3 className="font-semibold text-slate-900 mb-4">{t.contactInfo}</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center flex-shrink-0">
              <Phone className="w-5 h-5 text-slate-600" />
            </div>
            <div>
              <p className="text-xs text-slate-600">Phone</p>
              <p className="text-sm font-medium text-slate-900">{officer.phone}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center flex-shrink-0">
              <Mail className="w-5 h-5 text-slate-600" />
            </div>
            <div>
              <p className="text-xs text-slate-600">Email</p>
              <p className="text-sm font-medium text-slate-900">{officer.email}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Station Information */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-6">
        <h3 className="font-semibold text-slate-900 mb-4">{t.stationInfo}</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center flex-shrink-0">
              <MapPin className="w-5 h-5 text-slate-600" />
            </div>
            <div>
              <p className="text-xs text-slate-600">{t.station}</p>
              <p className="text-sm font-medium text-slate-900">{officer.station}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center flex-shrink-0">
              <Calendar className="w-5 h-5 text-slate-600" />
            </div>
            <div>
              <p className="text-xs text-slate-600">{t.memberSince}</p>
              <p className="text-sm font-medium text-slate-900">{officer.joinDate}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Stats */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-6">
        <h3 className="font-semibold text-slate-900 mb-4">{t.performance}</h3>
        <div className="grid grid-cols-3 gap-4">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-2xl font-bold text-emerald-600">{stat.value}</p>
              <p className="text-xs text-slate-600 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Settings */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-6">
        <h3 className="font-semibold text-slate-900 mb-4">{t.settings}</h3>
        
        {/* Language Toggle */}
        <div className="flex items-center justify-between py-3 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <Globe className="w-5 h-5 text-slate-600" />
            <span className="text-sm font-medium text-slate-900">{t.language}</span>
          </div>
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-2 bg-slate-100 rounded-lg px-3 py-2 hover:bg-slate-200 transition-colors"
          >
            <span className="text-sm font-medium text-slate-900">
              {language === "en" ? t.english : t.swahili}
            </span>
          </button>
        </div>

        {/* Other Settings */}
        <button className="flex items-center justify-between w-full py-3 hover:bg-slate-50 rounded-lg transition-colors">
          <div className="flex items-center gap-3">
            <Settings className="w-5 h-5 text-slate-600" />
            <span className="text-sm font-medium text-slate-900">App Settings</span>
          </div>
        </button>
      </div>

      {/* Logout Button */}
      <button className="w-full bg-red-50 hover:bg-red-100 text-red-600 font-semibold py-4 px-6 rounded-2xl transition-colors flex items-center justify-center gap-3">
        <LogOut className="w-5 h-5" />
        {t.logout}
      </button>
    </div>
  );
}
