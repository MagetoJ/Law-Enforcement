import { useState } from "react";
import { Camera, CheckCircle, XCircle, AlertCircle, ScanLine } from "lucide-react";

type ScanResult = {
  type: "business_permit" | "vehicle" | null;
  status: "valid" | "expired" | "invalid" | null;
  details: {
    name?: string;
    permitNumber?: string;
    plateNumber?: string;
    expiryDate?: string;
    businessType?: string;
  } | null;
};

export default function ScanPage() {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<ScanResult>({
    type: null,
    status: null,
    details: null,
  });

  const handleScan = () => {
    setIsScanning(true);
    
    // Simulate scan after 1.5 seconds
    setTimeout(() => {
      // Mock scan result
      setScanResult({
        type: "business_permit",
        status: "expired",
        details: {
          name: "Mama Njeri's Grocery",
          permitNumber: "BP-2024-1847",
          expiryDate: "15/11/2024",
          businessType: "Retail Shop",
        },
      });
      setIsScanning(false);
    }, 1500);
  };

  const resetScan = () => {
    setScanResult({
      type: null,
      status: null,
      details: null,
    });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="p-4 max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900">QR Scanner</h1>
          <p className="text-sm text-slate-600 mt-1">
            Scan business permits or vehicle windshields
          </p>
        </div>

        {/* Scanner Viewfinder */}
        <div className="relative mb-6">
          <div className="aspect-square bg-slate-900 rounded-3xl overflow-hidden relative">
            {/* Camera Mock */}
            <div className="absolute inset-0 bg-gradient-to-b from-slate-800/50 to-slate-900/50" />
            
            {/* Scanning Overlay */}
            {isScanning && (
              <div className="absolute inset-0">
                <div className="absolute inset-0 border-4 border-emerald-500 rounded-3xl animate-pulse" />
                <div className="absolute top-1/2 left-0 right-0 h-1 bg-emerald-500 animate-scan" />
              </div>
            )}

            {/* Scan Frame */}
            <div className="absolute inset-0 flex items-center justify-center p-8">
              <div className="relative w-full h-full max-w-xs max-h-xs">
                {/* Corner Brackets */}
                <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-white rounded-tl-xl" />
                <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-white rounded-tr-xl" />
                <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-white rounded-bl-xl" />
                <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-white rounded-br-xl" />
                
                {/* Center Icon */}
                {!isScanning && !scanResult.type && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <ScanLine className="w-16 h-16 text-white/50" />
                  </div>
                )}
              </div>
            </div>

            {/* Instructions */}
            {!isScanning && !scanResult.type && (
              <div className="absolute bottom-8 left-0 right-0 text-center">
                <p className="text-white text-sm">
                  Position QR code within the frame
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Scan Result Card */}
        {scanResult.type && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-6 animate-fadeIn">
            <div className="flex items-start gap-4 mb-4">
              {scanResult.status === "valid" && (
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-emerald-600" />
                </div>
              )}
              {scanResult.status === "expired" && (
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-6 h-6 text-amber-600" />
                </div>
              )}
              {scanResult.status === "invalid" && (
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <XCircle className="w-6 h-6 text-red-600" />
                </div>
              )}
              
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-lg font-semibold text-slate-900">
                    {scanResult.type === "business_permit" ? "Business Permit" : "Vehicle Registration"}
                  </h3>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      scanResult.status === "valid"
                        ? "bg-emerald-100 text-emerald-700"
                        : scanResult.status === "expired"
                        ? "bg-amber-100 text-amber-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {scanResult.status?.toUpperCase()}
                  </span>
                </div>
                
                <div className="space-y-2 mt-4">
                  {scanResult.details?.name && (
                    <div>
                      <p className="text-xs text-slate-600">Business Name</p>
                      <p className="text-sm font-medium text-slate-900">
                        {scanResult.details.name}
                      </p>
                    </div>
                  )}
                  {scanResult.details?.permitNumber && (
                    <div>
                      <p className="text-xs text-slate-600">Permit Number</p>
                      <p className="text-sm font-medium text-slate-900">
                        {scanResult.details.permitNumber}
                      </p>
                    </div>
                  )}
                  {scanResult.details?.businessType && (
                    <div>
                      <p className="text-xs text-slate-600">Business Type</p>
                      <p className="text-sm font-medium text-slate-900">
                        {scanResult.details.businessType}
                      </p>
                    </div>
                  )}
                  {scanResult.details?.expiryDate && (
                    <div>
                      <p className="text-xs text-slate-600">Expiry Date</p>
                      <p className="text-sm font-medium text-slate-900">
                        {scanResult.details.expiryDate}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 mt-6">
              {scanResult.status !== "valid" && (
                <button className="flex-1 bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-4 rounded-xl transition-colors">
                  Issue Ticket
                </button>
              )}
              <button
                onClick={resetScan}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-900 font-medium py-3 px-4 rounded-xl transition-colors"
              >
                Scan Another
              </button>
            </div>
          </div>
        )}

        {/* Scan Button */}
        {!scanResult.type && (
          <button
            onClick={handleScan}
            disabled={isScanning}
            className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white font-semibold py-4 px-6 rounded-2xl transition-colors flex items-center justify-center gap-3 shadow-lg shadow-emerald-600/30"
          >
            <Camera className="w-5 h-5" />
            {isScanning ? "Scanning..." : "Start Scan"}
          </button>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4 mt-6">
          <button className="bg-white border border-slate-200 rounded-xl p-4 text-left hover:bg-slate-50 transition-colors">
            <p className="text-sm font-medium text-slate-900">Scan History</p>
            <p className="text-xs text-slate-600 mt-1">28 scans today</p>
          </button>
          <button className="bg-white border border-slate-200 rounded-xl p-4 text-left hover:bg-slate-50 transition-colors">
            <p className="text-sm font-medium text-slate-900">Manual Entry</p>
            <p className="text-xs text-slate-600 mt-1">Enter permit number</p>
          </button>
        </div>
      </div>

      <style>{`
        @keyframes scan {
          0%, 100% { transform: translateY(-100%); }
          50% { transform: translateY(100%); }
        }
        .animate-scan {
          animation: scan 2s ease-in-out infinite;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
