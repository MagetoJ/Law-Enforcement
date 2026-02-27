import { useState } from "react";
import { Plus, FileText, Camera, Send, ChevronRight, MapPin, Calendar } from "lucide-react";

type Ticket = {
  id: string;
  offenseType: string;
  businessName: string;
  amount: number;
  status: "pending" | "paid" | "disputed";
  date: string;
};

const mockTickets: Ticket[] = [
  {
    id: "TKT-2024-1234",
    offenseType: "Expired Business Permit",
    businessName: "Mama Njeri's Grocery",
    amount: 5000,
    status: "pending",
    date: "2024-12-18",
  },
  {
    id: "TKT-2024-1233",
    offenseType: "Illegal Parking",
    businessName: "Vehicle KCB 456X",
    amount: 2000,
    status: "paid",
    date: "2024-12-17",
  },
  {
    id: "TKT-2024-1232",
    offenseType: "Illegal Dumping",
    businessName: "Market Street",
    amount: 10000,
    status: "pending",
    date: "2024-12-17",
  },
];

export default function TicketsPage() {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formStep, setFormStep] = useState(1);
  const [selectedOffense, setSelectedOffense] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);

  const offenseCategories = [
    { id: "expired_permit", name: "Expired Business Permit", fine: 5000 },
    { id: "illegal_parking", name: "Illegal Parking", fine: 2000 },
    { id: "illegal_dumping", name: "Illegal Dumping", fine: 10000 },
    { id: "unauthorized_structure", name: "Unauthorized Structure", fine: 15000 },
    { id: "noise_pollution", name: "Noise Pollution", fine: 3000 },
    { id: "sanitation_violation", name: "Sanitation Violation", fine: 7000 },
  ];

  const handlePhotoCapture = () => {
    // Mock photo capture
    setPhoto("https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400");
  };

  const handleSubmit = () => {
    // Mock submission
    alert("Ticket created! M-Pesa bill sent.");
    setShowCreateForm(false);
    setFormStep(1);
    setSelectedOffense("");
    setLocation("");
    setNotes("");
    setPhoto(null);
  };

  if (showCreateForm) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="p-4 max-w-2xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">New Ticket</h1>
              <p className="text-sm text-slate-600 mt-1">Step {formStep} of 3</p>
            </div>
            <button
              onClick={() => setShowCreateForm(false)}
              className="text-slate-600 hover:text-slate-900"
            >
              Cancel
            </button>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex gap-2">
              <div className={`flex-1 h-2 rounded-full ${formStep >= 1 ? "bg-emerald-600" : "bg-slate-200"}`} />
              <div className={`flex-1 h-2 rounded-full ${formStep >= 2 ? "bg-emerald-600" : "bg-slate-200"}`} />
              <div className={`flex-1 h-2 rounded-full ${formStep >= 3 ? "bg-emerald-600" : "bg-slate-200"}`} />
            </div>
          </div>

          {/* Step 1: Offense Category */}
          {formStep === 1 && (
            <div>
              <h2 className="text-lg font-semibold text-slate-900 mb-4">
                Select Offense Category
              </h2>
              <div className="space-y-3 mb-6">
                {offenseCategories.map((offense) => (
                  <button
                    key={offense.id}
                    onClick={() => setSelectedOffense(offense.id)}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                      selectedOffense === offense.id
                        ? "border-emerald-600 bg-emerald-50"
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-slate-900">{offense.name}</p>
                        <p className="text-sm text-slate-600 mt-1">
                          Fine: KES {offense.fine.toLocaleString()}
                        </p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-slate-400" />
                    </div>
                  </button>
                ))}
              </div>
              <button
                onClick={() => setFormStep(2)}
                disabled={!selectedOffense}
                className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white font-semibold py-4 px-6 rounded-xl transition-colors"
              >
                Continue
              </button>
            </div>
          )}

          {/* Step 2: Location & Photo */}
          {formStep === 2 && (
            <div>
              <h2 className="text-lg font-semibold text-slate-900 mb-4">
                Location & Evidence
              </h2>
              
              <div className="space-y-4 mb-6">
                {/* Location */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Location
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g., Mama Ngina Street"
                      className="w-full pl-11 pr-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Photo */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Photo Evidence
                  </label>
                  {photo ? (
                    <div className="relative">
                      <img
                        src={photo}
                        alt="Evidence"
                        className="w-full h-48 object-cover rounded-xl"
                      />
                      <button
                        onClick={() => setPhoto(null)}
                        className="absolute top-2 right-2 bg-red-600 text-white px-3 py-1 rounded-lg text-sm"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={handlePhotoCapture}
                      className="w-full border-2 border-dashed border-slate-300 rounded-xl p-8 hover:border-emerald-600 hover:bg-emerald-50 transition-colors"
                    >
                      <Camera className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                      <p className="text-sm text-slate-600">Tap to capture photo</p>
                    </button>
                  )}
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setFormStep(1)}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold py-4 px-6 rounded-xl transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={() => setFormStep(3)}
                  disabled={!location}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white font-semibold py-4 px-6 rounded-xl transition-colors"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Notes & Submit */}
          {formStep === 3 && (
            <div>
              <h2 className="text-lg font-semibold text-slate-900 mb-4">
                Additional Notes
              </h2>
              
              <div className="mb-6">
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Add any relevant details..."
                  rows={6}
                  className="w-full p-4 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent resize-none"
                />
              </div>

              {/* Summary */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 mb-6">
                <h3 className="font-semibold text-slate-900 mb-3">Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Offense:</span>
                    <span className="font-medium text-slate-900">
                      {offenseCategories.find((o) => o.id === selectedOffense)?.name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Location:</span>
                    <span className="font-medium text-slate-900">{location}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Fine Amount:</span>
                    <span className="font-medium text-emerald-600">
                      KES {offenseCategories.find((o) => o.id === selectedOffense)?.fine.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setFormStep(2)}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold py-4 px-6 rounded-xl transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={handleSubmit}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-4 px-6 rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Generate M-Pesa Bill
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Tickets</h1>
          <p className="text-sm text-slate-600 mt-1">{mockTickets.length} total tickets</p>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white p-3 rounded-full shadow-lg shadow-emerald-600/30 transition-colors"
        >
          <Plus className="w-6 h-6" />
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <p className="text-xs text-slate-600 mb-1">Pending</p>
          <p className="text-xl font-bold text-amber-600">
            {mockTickets.filter((t) => t.status === "pending").length}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <p className="text-xs text-slate-600 mb-1">Paid</p>
          <p className="text-xl font-bold text-emerald-600">
            {mockTickets.filter((t) => t.status === "paid").length}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <p className="text-xs text-slate-600 mb-1">Disputed</p>
          <p className="text-xl font-bold text-red-600">
            {mockTickets.filter((t) => t.status === "disputed").length}
          </p>
        </div>
      </div>

      {/* Ticket List */}
      <div className="space-y-3">
        {mockTickets.map((ticket) => (
          <div
            key={ticket.id}
            className="bg-white rounded-xl border border-slate-200 p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <FileText className="w-4 h-4 text-slate-400" />
                  <span className="text-xs font-medium text-slate-600">{ticket.id}</span>
                </div>
                <h3 className="font-semibold text-slate-900">{ticket.offenseType}</h3>
                <p className="text-sm text-slate-600 mt-1">{ticket.businessName}</p>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${
                  ticket.status === "paid"
                    ? "bg-emerald-100 text-emerald-700"
                    : ticket.status === "pending"
                    ? "bg-amber-100 text-amber-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {ticket.status.toUpperCase()}
              </span>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <Calendar className="w-4 h-4" />
                <span>{new Date(ticket.date).toLocaleDateString()}</span>
              </div>
              <span className="text-sm font-bold text-slate-900">
                KES {ticket.amount.toLocaleString()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
