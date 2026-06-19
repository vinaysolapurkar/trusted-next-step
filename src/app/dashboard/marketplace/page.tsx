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
  description: string;
  requirements: string[];
  myBid?: { amount: string; note: string; status: "pending" | "accepted" | "rejected" } | null;
}

const TYPE_COLORS: Record<string, { bg: string; text: string }> = {
  job: { bg: "#DBEAFE", text: "#1E40AF" },
  gig: { bg: "#F3E8FF", text: "#6A4C93" },
  project: { bg: "#DCFCE7", text: "#1B7A43" },
  turnaround: { bg: "#FEF3C7", text: "#92400E" },
};

const DEMO_OPPS: Opportunity[] = [
  {
    id: "o1", title: "Data Entry Specialist (Part-Time)", org: "FinServ Analytics Pvt Ltd",
    type: "job", city: "Bengaluru", sector: "Finance", budget: "₹15,000/mo", deadline: "2026-07-15",
    bids: 23, description: "Handle data entry for financial records, reconcile sheets, and generate weekly reports.",
    requirements: ["Spreadsheet basics", "Attention to detail", "12th Pass or above"],
    myBid: { amount: "₹14,000/mo", note: "I have completed Week 4 of data fundamentals.", status: "pending" },
  },
  {
    id: "o2", title: "Social Media Content Creator", org: "Bloom Bakery Co.",
    type: "gig", city: "Pune", sector: "Creative", budget: "₹5,000 per month", deadline: "2026-07-01",
    bids: 11, description: "Create 20 Instagram/WhatsApp posts per month for a local bakery.",
    requirements: ["Canva basics", "Good communication", "Smartphone camera OK"],
    myBid: null,
  },
  {
    id: "o3", title: "Retail Analytics Dashboard — 1 Month", org: "Kirana Insights",
    type: "project", city: "Online", sector: "Technology", budget: "₹25,000 fixed", deadline: "2026-06-30",
    bids: 7, description: "Build a simple sales dashboard in Google Sheets + Data Studio for a retail chain.",
    requirements: ["Google Sheets (Proficient)", "Basic SQL or formulas", "Data visualization"],
    myBid: null,
  },
  {
    id: "o4", title: "Accounts Turnaround — Small Business", org: "Sharma Hardware",
    type: "turnaround", city: "Mysuru", sector: "Finance", budget: "₹8,000 one-time", deadline: "2026-07-10",
    bids: 4, description: "Organise 6 months of scattered expense records, set up a simple ledger.",
    requirements: ["Basic accounting", "Spreadsheets", "Trustworthy references"],
    myBid: null,
  },
  {
    id: "o5", title: "English Tutor for Working Professionals", org: "UpSkill Hub",
    type: "gig", city: "Online", sector: "Education", budget: "₹400/hr", deadline: "2026-08-01",
    bids: 15, description: "Teach business English to working adults in 1-on-1 or group sessions.",
    requirements: ["Fluent English", "Patience", "Any teaching experience a plus"],
    myBid: null,
  },
  {
    id: "o6", title: "Inventory & Operations Assistant", org: "GreenFarm Organics",
    type: "job", city: "Bengaluru", sector: "Agriculture", budget: "₹18,000/mo", deadline: "2026-07-20",
    bids: 31, description: "Manage stock records, coordinate with suppliers, and assist the ops team.",
    requirements: ["Basic computer skills", "Graduate", "Organized and proactive"],
    myBid: null,
  },
];

const TYPES = ["All", "job", "gig", "project", "turnaround"];
const CITIES = ["All", "Bengaluru", "Pune", "Mysuru", "Online"];
const SECTORS = ["All", "Finance", "Technology", "Creative", "Education", "Agriculture"];

export default function MarketplacePage() {
  const [opps, setOpps] = useState<Opportunity[]>(DEMO_OPPS);
  const [filters, setFilters] = useState({ type: "All", city: "All", sector: "All" });
  const [selected, setSelected] = useState<Opportunity | null>(null);
  const [bidForm, setBidForm] = useState({ amount: "", note: "" });
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState("");
  const [tab, setTab] = useState<"browse" | "mybids">("browse");

  useEffect(() => {
    fetch("/api/marketplace")
      .then((r) => r.json())
      .then((d) => { if (Array.isArray(d)) setOpps(d); })
      .catch(() => {});
  }, []);

  const filtered = opps.filter((o) => {
    return (
      (filters.type === "All" || o.type === filters.type) &&
      (filters.city === "All" || o.city === filters.city) &&
      (filters.sector === "All" || o.sector === filters.sector)
    );
  });

  const myBids = opps.filter((o) => o.myBid != null);

  async function submitBid() {
    if (!selected || !bidForm.amount) return;
    setSubmitting(true);
    try {
      await fetch("/api/marketplace/bid", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ oppId: selected.id, ...bidForm }),
      });
    } catch {}
    setOpps((prev) =>
      prev.map((o) =>
        o.id === selected.id
          ? { ...o, myBid: { amount: bidForm.amount, note: bidForm.note, status: "pending" }, bids: o.bids + 1 }
          : o
      )
    );
    setToast(`Bid submitted for "${selected.title}"!`);
    setTimeout(() => setToast(""), 3000);
    setSelected(null);
    setBidForm({ amount: "", note: "" });
    setSubmitting(false);
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {toast && (
        <div className="fixed top-6 right-6 z-50 px-4 py-3 rounded-xl shadow-lg text-sm font-semibold"
          style={{ background: "#0B2E4F", color: "white" }}>
          {toast}
        </div>
      )}

      {/* Header */}
      <div className="rounded-2xl p-6 mb-6" style={{ background: "linear-gradient(135deg,#0B2E4F,#157A8C)" }}>
        <h1 className="text-2xl font-bold text-white mb-1">Opportunities Marketplace</h1>
        <p style={{ color: "rgba(255,255,255,0.7)" }} className="text-sm">
          Jobs, gigs, projects, and turnarounds — matched to your skills.
        </p>
        <div className="flex gap-6 mt-4">
          {[
            { label: "Total Listed", value: opps.length },
            { label: "My Bids", value: myBids.length },
            { label: "Sectors", value: new Set(opps.map((o) => o.sector)).size },
          ].map(({ label, value }) => (
            <div key={label} className="text-center">
              <div className="text-2xl font-bold text-white">{value}</div>
              <div className="text-xs" style={{ color: "rgba(255,255,255,0.6)" }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        {(["browse", "mybids"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className="px-5 py-2 rounded-xl text-sm font-semibold transition-all"
            style={{
              background: tab === t ? "linear-gradient(90deg,#0B2E4F,#157A8C)" : "white",
              color: tab === t ? "white" : "#5B6B73",
              boxShadow: tab === t ? "0 2px 8px rgba(11,46,79,0.2)" : "none",
            }}
          >
            {t === "browse" ? "Browse Opportunities" : `My Bids (${myBids.length})`}
          </button>
        ))}
      </div>

      {tab === "browse" && (
        <>
          {/* Filters */}
          <div className="flex flex-wrap gap-3 mb-6">
            {[
              { key: "type", options: TYPES, label: "Type" },
              { key: "city", options: CITIES, label: "City" },
              { key: "sector", options: SECTORS, label: "Sector" },
            ].map(({ key, options, label }) => (
              <div key={key} className="flex items-center gap-2">
                <span className="text-xs font-semibold" style={{ color: "#5B6B73" }}>{label}:</span>
                <select
                  value={filters[key as keyof typeof filters]}
                  onChange={(e) => setFilters((f) => ({ ...f, [key]: e.target.value }))}
                  className="px-3 py-1.5 rounded-lg text-sm outline-none"
                  style={{ border: "1.5px solid #DDE7EB", background: "white", color: "#1B2A33" }}
                >
                  {options.map((o) => <option key={o} value={o}>{o === "turnaround" ? "Turnaround" : o.charAt(0).toUpperCase() + o.slice(1)}</option>)}
                </select>
              </div>
            ))}
          </div>

          {/* Opportunity Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((opp) => {
              const tc = TYPE_COLORS[opp.type];
              return (
                <button
                  key={opp.id}
                  onClick={() => { setSelected(opp); setBidForm({ amount: "", note: "" }); }}
                  className="rounded-2xl p-5 text-left transition-all hover:shadow-lg"
                  style={{ background: "white", boxShadow: "0 2px 12px rgba(11,46,79,0.07)" }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="px-2 py-0.5 rounded-full text-xs font-bold capitalize" style={{ background: tc.bg, color: tc.text }}>
                      {opp.type}
                    </span>
                    {opp.myBid && (
                      <span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: "#DCFCE7", color: "#1B7A43" }}>✓ Bid</span>
                    )}
                  </div>
                  <h4 className="font-bold text-sm mb-1 leading-snug" style={{ color: "#0B2E4F" }}>{opp.title}</h4>
                  <p className="text-xs mb-3" style={{ color: "#5B6B73" }}>{opp.org}</p>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {[opp.city, opp.sector].map((tag) => (
                      <span key={tag} className="px-2 py-0.5 rounded-full text-xs" style={{ background: "#EEF4F6", color: "#157A8C" }}>{tag}</span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-xs" style={{ color: "#5B6B73" }}>
                    <span className="font-bold" style={{ color: "#1B7A43" }}>{opp.budget}</span>
                    <span>{opp.bids} bids · due {new Date(opp.deadline).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </>
      )}

      {tab === "mybids" && (
        <div className="flex flex-col gap-4">
          {myBids.length === 0 ? (
            <div className="rounded-2xl p-8 text-center" style={{ background: "white" }}>
              <div className="text-4xl mb-3">📭</div>
              <p style={{ color: "#5B6B73" }}>You haven&apos;t placed any bids yet.</p>
            </div>
          ) : (
            myBids.map((opp) => {
              const statusColors = {
                pending: { bg: "#FEF3C7", text: "#92400E" },
                accepted: { bg: "#DCFCE7", text: "#1B7A43" },
                rejected: { bg: "#FEE2E2", text: "#B91C1C" },
              };
              const sc = opp.myBid ? statusColors[opp.myBid.status] : statusColors.pending;
              return (
                <div key={opp.id} className="rounded-2xl p-5" style={{ background: "white", boxShadow: "0 2px 12px rgba(11,46,79,0.07)" }}>
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-bold" style={{ color: "#0B2E4F" }}>{opp.title}</h4>
                      <p className="text-xs" style={{ color: "#5B6B73" }}>{opp.org} · {opp.city}</p>
                    </div>
                    <span className="px-2 py-1 rounded-full text-xs font-semibold capitalize" style={{ background: sc.bg, color: sc.text }}>
                      {opp.myBid?.status}
                    </span>
                  </div>
                  <div className="mt-3 p-3 rounded-xl" style={{ background: "#EEF4F6" }}>
                    <div className="text-xs font-semibold mb-1" style={{ color: "#157A8C" }}>Your Bid</div>
                    <div className="font-bold" style={{ color: "#0B2E4F" }}>{opp.myBid?.amount}</div>
                    {opp.myBid?.note && <p className="text-xs mt-1" style={{ color: "#5B6B73" }}>{opp.myBid.note}</p>}
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(11,46,79,0.7)" }}
          onClick={() => setSelected(null)}>
          <div className="rounded-2xl p-6 w-full max-w-lg max-h-screen overflow-y-auto"
            style={{ background: "white" }}
            onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="px-2 py-0.5 rounded-full text-xs font-bold capitalize mr-2"
                  style={{ background: TYPE_COLORS[selected.type].bg, color: TYPE_COLORS[selected.type].text }}>
                  {selected.type}
                </span>
                <h3 className="font-bold text-lg mt-2" style={{ color: "#0B2E4F" }}>{selected.title}</h3>
                <p className="text-sm" style={{ color: "#5B6B73" }}>{selected.org}</p>
              </div>
              <button onClick={() => setSelected(null)} className="text-xl" style={{ color: "#5B6B73" }}>×</button>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {[selected.city, selected.sector].map((t) => (
                <span key={t} className="px-2 py-1 rounded-full text-xs" style={{ background: "#EEF4F6", color: "#157A8C" }}>{t}</span>
              ))}
              <span className="px-2 py-1 rounded-full text-xs font-bold" style={{ background: "#DCFCE7", color: "#1B7A43" }}>{selected.budget}</span>
            </div>

            <p className="text-sm mb-4" style={{ color: "#5B6B73" }}>{selected.description}</p>

            <div className="mb-4">
              <div className="text-xs font-bold mb-2" style={{ color: "#0B2E4F" }}>Requirements</div>
              <ul className="flex flex-col gap-1">
                {selected.requirements.map((req) => (
                  <li key={req} className="flex items-center gap-2 text-xs" style={{ color: "#5B6B73" }}>
                    <span style={{ color: "#2EC4B6" }}>✓</span>{req}
                  </li>
                ))}
              </ul>
            </div>

            <div className="text-xs mb-4" style={{ color: "#5B6B73" }}>
              {selected.bids} bids placed · Deadline {new Date(selected.deadline).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
            </div>

            {selected.myBid ? (
              <div className="p-4 rounded-xl" style={{ background: "#DCFCE7" }}>
                <div className="text-sm font-semibold" style={{ color: "#1B7A43" }}>✓ You have already bid on this opportunity</div>
                <div className="text-sm mt-1" style={{ color: "#1B2A33" }}>Bid: {selected.myBid.amount} · Status: {selected.myBid.status}</div>
              </div>
            ) : (
              <div className="border-t pt-4" style={{ borderColor: "#DDE7EB" }}>
                <h4 className="font-bold mb-3" style={{ color: "#0B2E4F" }}>Place Your Bid</h4>
                <div className="flex flex-col gap-3">
                  <div>
                    <label className="block text-xs font-semibold mb-1" style={{ color: "#157A8C" }}>Your Rate / Amount</label>
                    <input
                      type="text" placeholder="e.g. ₹14,000/mo or ₹22,000 fixed"
                      value={bidForm.amount}
                      onChange={(e) => setBidForm((f) => ({ ...f, amount: e.target.value }))}
                      className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                      style={{ border: "1.5px solid #DDE7EB", background: "#F2F7F9" }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1" style={{ color: "#157A8C" }}>Cover Note (optional)</label>
                    <textarea
                      placeholder="Briefly explain why you&apos;re a good fit…"
                      value={bidForm.note}
                      onChange={(e) => setBidForm((f) => ({ ...f, note: e.target.value }))}
                      rows={3}
                      className="w-full px-3 py-2 rounded-lg text-sm outline-none resize-none"
                      style={{ border: "1.5px solid #DDE7EB", background: "#F2F7F9" }}
                    />
                  </div>
                  <button
                    onClick={submitBid}
                    disabled={!bidForm.amount || submitting}
                    className="w-full py-3 rounded-xl font-semibold text-sm text-white"
                    style={{ background: bidForm.amount ? "linear-gradient(90deg,#157A8C,#2EC4B6)" : "#DDE7EB" }}
                  >
                    {submitting ? "Submitting…" : "Submit Bid →"}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
