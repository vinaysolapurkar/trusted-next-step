"use client";

import { useEffect, useState } from "react";

interface Opportunity {
  id: string;
  title: string;
  org: string;
  type: "job" | "gig" | "project" | "turnaround";
  city: string;
  sector: string;
  budget: string;
  deadline: string;
  bids: number;
  status: "active" | "closed" | "draft";
}

interface Bid {
  id: string;
  userName: string;
  userEmail: string;
  amount: string;
  note: string;
  status: "pending" | "accepted" | "rejected";
  submittedAt: string;
}

const DEMO_OPPS: Opportunity[] = [
  { id: "o1", title: "Data Entry Specialist (Part-Time)", org: "FinServ Analytics", type: "job", city: "Bengaluru", sector: "Finance", budget: "₹15,000/mo", deadline: "2026-07-15", bids: 23, status: "active" },
  { id: "o2", title: "Social Media Content Creator", org: "Bloom Bakery Co.", type: "gig", city: "Pune", sector: "Creative", budget: "₹5,000/mo", deadline: "2026-07-01", bids: 11, status: "active" },
  { id: "o3", title: "Retail Analytics Dashboard", org: "Kirana Insights", type: "project", city: "Online", sector: "Technology", budget: "₹25,000 fixed", deadline: "2026-06-30", bids: 7, status: "active" },
  { id: "o4", title: "Accounts Turnaround", org: "Sharma Hardware", type: "turnaround", city: "Mysuru", sector: "Finance", budget: "₹8,000 one-time", deadline: "2026-07-10", bids: 4, status: "active" },
  { id: "o5", title: "English Tutor", org: "UpSkill Hub", type: "gig", city: "Online", sector: "Education", budget: "₹400/hr", deadline: "2026-08-01", bids: 15, status: "draft" },
];

const DEMO_BIDS: Record<string, Bid[]> = {
  o1: [
    { id: "b1", userName: "Ravi Kumar", userEmail: "ravi@example.com", amount: "₹14,000/mo", note: "Completed 4 weeks of data fundamentals.", status: "pending", submittedAt: "2026-06-15" },
    { id: "b2", userName: "Meena Patel", userEmail: "meena@example.com", amount: "₹15,000/mo", note: "3 years data entry experience.", status: "accepted", submittedAt: "2026-06-14" },
    { id: "b3", userName: "Arjun Nair", userEmail: "arjun@example.com", amount: "₹12,000/mo", note: "Looking for first job opportunity.", status: "rejected", submittedAt: "2026-06-13" },
  ],
  o2: [
    { id: "b4", userName: "Kavita Singh", userEmail: "kavita@example.com", amount: "₹4,500/mo", note: "Portfolio available.", status: "pending", submittedAt: "2026-06-16" },
  ],
};

const TYPE_COLORS: Record<string, { bg: string; text: string }> = {
  job: { bg: "#DBEAFE", text: "#1E40AF" },
  gig: { bg: "#F3E8FF", text: "#6A4C93" },
  project: { bg: "#DCFCE7", text: "#1B7A43" },
  turnaround: { bg: "#FEF3C7", text: "#92400E" },
};

const STATUS_COLORS = {
  active: { bg: "#DCFCE7", text: "#1B7A43" },
  closed: { bg: "#EEF4F6", text: "#5B6B73" },
  draft: { bg: "#FEF3C7", text: "#92400E" },
};

const BID_STATUS_COLORS = {
  pending: { bg: "#FEF3C7", text: "#92400E" },
  accepted: { bg: "#DCFCE7", text: "#1B7A43" },
  rejected: { bg: "#FEE2E2", text: "#B91C1C" },
};

const BLANK_FORM = { title: "", org: "", type: "job" as Opportunity["type"], city: "", sector: "Technology", budget: "", deadline: "" };

export default function AdminMarketplacePage() {
  const [opps, setOpps] = useState<Opportunity[]>(DEMO_OPPS);
  const [bids, setBids] = useState<Record<string, Bid[]>>(DEMO_BIDS);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(BLANK_FORM);
  const [selectedOpp, setSelectedOpp] = useState<Opportunity | null>(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    fetch("/api/admin/marketplace")
      .then((r) => r.json())
      .then((d) => { if (Array.isArray(d)) setOpps(d); })
      .catch(() => {});
  }, []);

  async function createOpp(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const newOpp: Opportunity = {
      id: `o${Date.now()}`,
      title: form.title,
      org: form.org,
      type: form.type,
      city: form.city,
      sector: form.sector,
      budget: form.budget,
      deadline: form.deadline,
      bids: 0,
      status: "active",
    };
    try {
      await fetch("/api/admin/marketplace", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newOpp),
      });
    } catch {}
    setOpps((prev) => [...prev, newOpp]);
    setForm(BLANK_FORM);
    setShowForm(false);
    setToast(`Opportunity "${newOpp.title}" created!`);
    setTimeout(() => setToast(""), 2500);
    setSaving(false);
  }

  function updateBidStatus(oppId: string, bidId: string, status: Bid["status"]) {
    setBids((prev) => ({
      ...prev,
      [oppId]: (prev[oppId] || []).map((b) => b.id === bidId ? { ...b, status } : b),
    }));
  }

  function deleteOpp(id: string) {
    if (!confirm("Delete this opportunity?")) return;
    setOpps((prev) => prev.filter((o) => o.id !== id));
    if (selectedOpp?.id === id) setSelectedOpp(null);
  }

  const stats = {
    total: opps.length,
    active: opps.filter((o) => o.status === "active").length,
    totalBids: opps.reduce((a, o) => a + o.bids, 0),
    avgBids: opps.length > 0 ? Math.round(opps.reduce((a, o) => a + o.bids, 0) / opps.length) : 0,
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {toast && (
        <div className="fixed top-6 right-6 z-50 px-4 py-3 rounded-xl shadow-lg text-sm font-semibold" style={{ background: "#0B2E4F", color: "white" }}>
          {toast}
        </div>
      )}

      <div className="rounded-2xl p-6 mb-6" style={{ background: "linear-gradient(135deg,#0B2E4F,#157A8C)" }}>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">Marketplace Management</h1>
            <p style={{ color: "rgba(255,255,255,0.7)" }} className="text-sm">Manage opportunities and review bids</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-5 py-2.5 rounded-xl font-semibold text-white text-sm"
            style={{ background: "#2EC4B6" }}
          >
            {showForm ? "Cancel" : "+ New Opportunity"}
          </button>
        </div>
        <div className="flex gap-6 mt-4">
          {Object.entries(stats).map(([k, v]) => (
            <div key={k} className="text-center">
              <div className="text-2xl font-bold text-white">{v}</div>
              <div className="text-xs capitalize" style={{ color: "rgba(255,255,255,0.6)" }}>{k.replace(/([A-Z])/g, " $1")}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Create Form */}
      {showForm && (
        <form onSubmit={createOpp} className="rounded-2xl p-6 mb-6" style={{ background: "white", boxShadow: "0 2px 16px rgba(11,46,79,0.1)", border: "2px solid #2EC4B6" }}>
          <h3 className="font-bold text-lg mb-4" style={{ color: "#0B2E4F" }}>Create New Opportunity</h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { key: "title", label: "Job / Opportunity Title" },
              { key: "org", label: "Organisation / Client" },
              { key: "city", label: "City / Location" },
              { key: "budget", label: "Budget / Rate" },
              { key: "deadline", label: "Application Deadline", type: "date" },
            ].map(({ key, label, type }) => (
              <div key={key}>
                <label className="block text-xs font-semibold mb-1" style={{ color: "#157A8C" }}>{label}</label>
                <input
                  type={type || "text"} required
                  value={form[key as keyof typeof form]}
                  onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                  style={{ border: "1.5px solid #DDE7EB", background: "#F2F7F9" }}
                />
              </div>
            ))}
            <div>
              <label className="block text-xs font-semibold mb-1" style={{ color: "#157A8C" }}>Type</label>
              <select value={form.type} onChange={(e) => setForm((f) => ({ ...f, type: e.target.value as Opportunity["type"] }))}
                className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                style={{ border: "1.5px solid #DDE7EB", background: "#F2F7F9" }}>
                {["job", "gig", "project", "turnaround"].map((t) => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1" style={{ color: "#157A8C" }}>Sector</label>
              <select value={form.sector} onChange={(e) => setForm((f) => ({ ...f, sector: e.target.value }))}
                className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                style={{ border: "1.5px solid #DDE7EB", background: "#F2F7F9" }}>
                {["Technology", "Finance", "Creative", "Education", "Agriculture", "Healthcare", "Business"].map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <button type="submit" disabled={saving} className="mt-5 px-6 py-2.5 rounded-xl font-semibold text-sm text-white"
            style={{ background: "linear-gradient(90deg,#157A8C,#2EC4B6)" }}>
            {saving ? "Creating…" : "Create Opportunity"}
          </button>
        </form>
      )}

      <div className="flex gap-6">
        {/* Opportunities List */}
        <div className="flex-1 flex flex-col gap-4 min-w-0">
          {opps.map((opp) => {
            const tc = TYPE_COLORS[opp.type];
            const sc = STATUS_COLORS[opp.status];
            const isSelected = selectedOpp?.id === opp.id;
            return (
              <div
                key={opp.id}
                className="rounded-2xl p-5 cursor-pointer transition-all"
                onClick={() => setSelectedOpp(isSelected ? null : opp)}
                style={{
                  background: "white",
                  boxShadow: "0 2px 12px rgba(11,46,79,0.07)",
                  border: isSelected ? "2px solid #2EC4B6" : "2px solid transparent",
                }}
              >
                <div className="flex items-start justify-between flex-wrap gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="px-2 py-0.5 rounded-full text-xs font-bold capitalize" style={{ background: tc.bg, color: tc.text }}>{opp.type}</span>
                      <span className="px-2 py-0.5 rounded-full text-xs font-semibold capitalize" style={{ background: sc.bg, color: sc.text }}>{opp.status}</span>
                    </div>
                    <h4 className="font-bold" style={{ color: "#0B2E4F" }}>{opp.title}</h4>
                    <p className="text-xs" style={{ color: "#5B6B73" }}>{opp.org} · {opp.city} · {opp.sector}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="font-bold text-sm" style={{ color: "#1B7A43" }}>{opp.budget}</div>
                    <div className="text-xs" style={{ color: "#5B6B73" }}>{opp.bids} bids</div>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs" style={{ color: "#5B6B73" }}>
                    Deadline: {new Date(opp.deadline).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                  </span>
                  <div className="flex gap-2">
                    <button onClick={(e) => { e.stopPropagation(); setSelectedOpp(opp); }}
                      className="px-3 py-1 rounded-lg text-xs font-semibold" style={{ background: "#EEF4F6", color: "#157A8C" }}>
                      View Bids ({bids[opp.id]?.length || 0})
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); deleteOpp(opp.id); }}
                      className="px-3 py-1 rounded-lg text-xs font-semibold" style={{ background: "#FEE2E2", color: "#B91C1C" }}>
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bids Panel */}
        {selectedOpp && (
          <div className="w-80 flex-shrink-0 rounded-2xl p-5 self-start sticky top-6"
            style={{ background: "white", boxShadow: "0 4px 24px rgba(11,46,79,0.12)" }}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-bold text-sm" style={{ color: "#0B2E4F" }}>Bids for</h3>
                <p className="text-xs" style={{ color: "#5B6B73" }}>{selectedOpp.title}</p>
              </div>
              <button onClick={() => setSelectedOpp(null)} style={{ color: "#5B6B73" }}>×</button>
            </div>
            {(bids[selectedOpp.id] || []).length === 0 ? (
              <p className="text-sm" style={{ color: "#5B6B73" }}>No bids yet.</p>
            ) : (
              <div className="flex flex-col gap-3">
                {(bids[selectedOpp.id] || []).map((bid) => {
                  const bsc = BID_STATUS_COLORS[bid.status];
                  return (
                    <div key={bid.id} className="p-3 rounded-xl" style={{ background: "#EEF4F6" }}>
                      <div className="flex items-start justify-between mb-1">
                        <div>
                          <div className="text-xs font-bold" style={{ color: "#0B2E4F" }}>{bid.userName}</div>
                          <div className="text-xs" style={{ color: "#5B6B73" }}>{bid.userEmail}</div>
                        </div>
                        <span className="px-2 py-0.5 rounded-full text-xs font-semibold capitalize"
                          style={{ background: bsc.bg, color: bsc.text }}>{bid.status}</span>
                      </div>
                      <div className="font-bold text-sm mb-1" style={{ color: "#1B7A43" }}>{bid.amount}</div>
                      {bid.note && <p className="text-xs mb-2" style={{ color: "#5B6B73" }}>{bid.note}</p>}
                      <div className="flex gap-1.5">
                        <button
                          onClick={() => updateBidStatus(selectedOpp.id, bid.id, "accepted")}
                          disabled={bid.status === "accepted"}
                          className="flex-1 py-1 rounded-lg text-xs font-semibold transition-all"
                          style={{ background: bid.status === "accepted" ? "#DCFCE7" : "#EEF4F6", color: bid.status === "accepted" ? "#1B7A43" : "#5B6B73" }}
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => updateBidStatus(selectedOpp.id, bid.id, "rejected")}
                          disabled={bid.status === "rejected"}
                          className="flex-1 py-1 rounded-lg text-xs font-semibold"
                          style={{ background: bid.status === "rejected" ? "#FEE2E2" : "#EEF4F6", color: bid.status === "rejected" ? "#B91C1C" : "#5B6B73" }}
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
