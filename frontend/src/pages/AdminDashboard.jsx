import { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";

// ─── DEMO DATA (mirrors schema.sql seed) ─────────────────────────────────────
const DEMO_CLIENTS = [
  {
    id: "c1", name: "Aarav Sharma",   email: "aarav@gmail.com",   phone: "+977-9841234567",
    company: "Sharma Traders",    business: "E-commerce",  goal: "Increase Sales",
    budget: "$5k – $15k",  features: ["Website","Payments","SEO"],
    extra: "Need Nepali language support", score: 75,
    recommendation: "E-Commerce Web Platform",
    costMin: 700000, costMax: 2100000, weeks: 10,
    submittedAt: "2025-04-15T09:22:00Z", status: "contacted",
  },
  {
    id: "c2", name: "Priya Thapa",    email: "priya@gmail.com",   phone: "+977-9851234567",
    company: "Thapa Boutique",    business: "Salon",       goal: "Online Presence",
    budget: "Under $5k",   features: ["Website","Mobile App"],
    extra: "Instagram integration needed", score: 55,
    recommendation: "Salon Management & Booking Platform",
    costMin: 550000, costMax: 700000, weeks: 6,
    submittedAt: "2025-04-16T11:05:00Z", status: "new",
  },
  {
    id: "c3", name: "Bikash Rai",     email: "bikash@gmail.com",  phone: "+977-9861234567",
    company: "Rai Enterprises",   business: "Startup",     goal: "Automation",
    budget: "$15k – $50k", features: ["Website","AI Chatbot","Dashboard","Cloud Hosting"],
    extra: "B2B SaaS product idea", score: 85,
    recommendation: "MVP Digital Product Development",
    costMin: 2100000, costMax: 7000000, weeks: 16,
    submittedAt: "2025-04-17T14:30:00Z", status: "in_progress",
  },
  {
    id: "c4", name: "Sunita Karki",   email: "sunita@gmail.com",  phone: "+977-9871234567",
    company: "Karki Hospital",    business: "Healthcare",  goal: "Customer Engagement",
    budget: "$5k – $15k",  features: ["Website","Dashboard","Payments"],
    extra: "HIPAA compliance required", score: 80,
    recommendation: "Healthcare Digital Platform",
    costMin: 700000, costMax: 2100000, weeks: 10,
    submittedAt: "2025-04-18T08:10:00Z", status: "converted",
  },
  {
    id: "c5", name: "Roshan Gurung",  email: "roshan@gmail.com",  phone: "+977-9881234567",
    company: "Gurung Tech Startup",business: "Startup",    goal: "Mobile App",
    budget: "Flexible",    features: ["Mobile App","AI Chatbot","Payments","Cloud Hosting"],
    extra: "React Native preferred", score: 70,
    recommendation: "MVP Digital Product Development",
    costMin: 2100000, costMax: 7000000, weeks: 12,
    submittedAt: "2025-04-19T16:45:00Z", status: "new",
  },
  {
    id: "c6", name: "Anita Shrestha", email: "anita@gmail.com",   phone: "+977-9891234567",
    company: "Shrestha Restaurant",business: "Restaurant", goal: "Increase Sales",
    budget: "Under $5k",   features: ["Website","Payments"],
    extra: "Foodmandu integration wanted", score: 60,
    recommendation: "Restaurant Digital Ordering System",
    costMin: 550000, costMax: 700000, weeks: 6,
    submittedAt: "2025-04-20T10:00:00Z", status: "contacted",
  },
  {
    id: "c7", name: "Dev Poudel",     email: "dev@gmail.com",     phone: "+977-9812345678",
    company: "Poudel Academy",    business: "Education",   goal: "Brand Growth",
    budget: "$5k – $15k",  features: ["Website","Mobile App","SEO"],
    extra: "Nepali & English bilingual site", score: 65,
    recommendation: "EdTech Learning Management System",
    costMin: 700000, costMax: 2100000, weeks: 10,
    submittedAt: "2025-04-21T13:20:00Z", status: "new",
  },
  {
    id: "c8", name: "Mina Tamang",    email: "mina@gmail.com",    phone: "+977-9822345678",
    company: "Tamang Salon",      business: "Salon",       goal: "Brand Growth",
    budget: "Under $5k",   features: ["Website","SEO"],
    extra: "Need online booking system", score: 50,
    recommendation: "Salon Management & Booking Platform",
    costMin: 550000, costMax: 700000, weeks: 6,
    submittedAt: "2025-04-22T09:55:00Z", status: "closed",
  },
];

// Merge localStorage submissions with demo data
const loadAllClients = () => {
  try {
    const stored = JSON.parse(localStorage.getItem("allSubmissions") || "[]");
    return [...DEMO_CLIENTS, ...stored];
  } catch { return DEMO_CLIENTS; }
};

const STATUS_META = {
  new:         { label: "New",         color: "#3B82F6", bg: "rgba(59,130,246,0.12)"  },
  contacted:   { label: "Contacted",   color: "#F59E0B", bg: "rgba(245,158,11,0.12)"  },
  in_progress: { label: "In Progress", color: "#8B5CF6", bg: "rgba(139,92,246,0.12)"  },
  converted:   { label: "Converted",   color: "#22C55E", bg: "rgba(34,197,94,0.12)"   },
  closed:      { label: "Closed",      color: "#64748B", bg: "rgba(100,116,139,0.12)" },
};

const SCORE_COLOR = (s) => s >= 75 ? "#22C55E" : s >= 55 ? "#F59E0B" : "#EF4444";

const fmtNPR = (n) => `NPR ${(n / 100000).toFixed(1)}L`;
const fmtDate = (iso) => new Date(iso).toLocaleDateString("en-NP", { day: "2-digit", month: "short", year: "numeric" });

// ─── SIMPLE BAR CHART ────────────────────────────────────────────────────────
function BarChart({ data, color = "#3B82F6" }) {
  const max = Math.max(...data.map(d => d.value), 1);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {data.map((d, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 110, fontSize: 12, color: "#94A3B8", textAlign: "right", flexShrink: 0, fontFamily: "var(--af)" }}>{d.label}</div>
          <div style={{ flex: 1, height: 8, background: "rgba(255,255,255,0.06)", borderRadius: 4, overflow: "hidden" }}>
            <div style={{
              height: "100%", borderRadius: 4,
              background: typeof color === "function" ? color(i) : color,
              width: `${(d.value / max) * 100}%`,
              transition: "width 0.8s cubic-bezier(0.4,0,0.2,1)",
            }} />
          </div>
          <div style={{ width: 28, fontSize: 12, fontWeight: 700, color: "#CBD5E1", textAlign: "right", fontFamily: "var(--af)" }}>{d.value}</div>
        </div>
      ))}
    </div>
  );
}

// ─── DONUT CHART ─────────────────────────────────────────────────────────────
function DonutChart({ data, size = 130 }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  let offset = 0;
  const r = 46; const cx = size / 2; const cy = size / 2;
  const circ = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={14} />
      {data.map((d, i) => {
        const pct = total ? d.value / total : 0;
        const dash = pct * circ;
        const gap  = circ - dash;
        const seg = (
          <circle key={i} cx={cx} cy={cy} r={r} fill="none"
            stroke={d.color} strokeWidth={14}
            strokeDasharray={`${dash} ${gap}`}
            strokeDashoffset={-offset * circ}
            style={{ transition: "stroke-dasharray 0.8s ease" }}
          />
        );
        offset += pct;
        return seg;
      })}
    </svg>
  );
}

// ─── CLIENT DETAIL MODAL ─────────────────────────────────────────────────────
function ClientModal({ client, onClose, onStatusChange }) {
  const sm = STATUS_META[client.status] || STATUS_META.new;
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState(() => {
    try { return JSON.parse(localStorage.getItem(`notes_${client.id}`) || "[]"); } catch { return []; }
  });
  const [status, setStatus] = useState(client.status);

  const saveNote = () => {
    if (!note.trim()) return;
    const n = { text: note, date: new Date().toISOString(), admin: "Admin" };
    const updated = [n, ...notes];
    setNotes(updated);
    localStorage.setItem(`notes_${client.id}`, JSON.stringify(updated));
    setNote("");
  };

  const changeStatus = (s) => {
    setStatus(s);
    onStatusChange(client.id, s);
  };

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 1000,
      background: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "20px",
    }} onClick={onClose}>
      <div style={{
        background: "#0d1f38", border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: 20, width: "100%", maxWidth: 720,
        maxHeight: "90vh", overflowY: "auto",
        padding: "32px",
      }} onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
              <div style={{
                width: 44, height: 44, borderRadius: "50%",
                background: "linear-gradient(135deg,#3B82F6,#6366F1)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 16, fontWeight: 800, color: "white",
              }}>{client.name[0]}</div>
              <div>
                <div style={{ fontSize: 18, fontWeight: 800, color: "white" }}>{client.name}</div>
                <div style={{ fontSize: 13, color: "#64748B" }}>{client.company} · {client.email}</div>
              </div>
            </div>
          </div>
          <button onClick={onClose} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#94A3B8", width: 32, height: 32, cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>×</button>
        </div>

        {/* Score + status row */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 12, marginBottom: 24 }}>
          {[
            { label: "Readiness Score", value: `${client.score}/100`, color: SCORE_COLOR(client.score) },
            { label: "Recommended Solution", value: client.recommendation, color: "#60A5FA" },
            { label: "Est. Cost", value: `${fmtNPR(client.costMin)} – ${fmtNPR(client.costMax)}`, color: "#34D399" },
            { label: "Timeline", value: `${client.weeks} weeks`, color: "#A78BFA" },
          ].map((item, i) => (
            <div key={i} style={{ padding: "14px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 12 }}>
              <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.8, color: "#64748B", marginBottom: 5 }}>{item.label}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: item.color, lineHeight: 1.4 }}>{item.value}</div>
            </div>
          ))}
        </div>

        {/* Questionnaire answers */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.8, color: "#64748B", marginBottom: 12 }}>Questionnaire Answers</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {[
              { k: "Business Type", v: client.business },
              { k: "Primary Goal",  v: client.goal },
              { k: "Budget Range",  v: client.budget },
              { k: "Phone",         v: client.phone },
              { k: "Features Selected", v: client.features?.join(", ") || "—" },
              { k: "Extra Context", v: client.extra || "Not provided" },
            ].map((row, i) => (
              <div key={i} style={{ padding: "10px 14px", background: "rgba(255,255,255,0.03)", borderRadius: 10, border: "1px solid rgba(255,255,255,0.06)" }}>
                <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", color: "#64748B", marginBottom: 3 }}>{row.k}</div>
                <div style={{ fontSize: 13, color: "#CBD5E1" }}>{row.v}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Status change */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.8, color: "#64748B", marginBottom: 10 }}>Update Status</div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {Object.entries(STATUS_META).map(([key, meta]) => (
              <button key={key} onClick={() => changeStatus(key)} style={{
                padding: "6px 14px", borderRadius: 100,
                border: `1px solid ${status === key ? meta.color : "rgba(255,255,255,0.08)"}`,
                background: status === key ? meta.bg : "transparent",
                color: status === key ? meta.color : "#64748B",
                fontSize: 12, fontWeight: 600, cursor: "pointer",
                fontFamily: "var(--af)", transition: "all 0.2s",
              }}>{meta.label}</button>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.8, color: "#64748B", marginBottom: 10 }}>Admin Notes</div>
          <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
            <input
              value={note} onChange={e => setNote(e.target.value)}
              onKeyDown={e => e.key === "Enter" && saveNote()}
              placeholder="Add a note about this client..."
              style={{
                flex: 1, padding: "10px 14px",
                background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 10, color: "white", fontSize: 13,
                fontFamily: "var(--af)", outline: "none",
              }}
            />
            <button onClick={saveNote} style={{
              padding: "10px 18px", background: "#3B82F6", border: "none",
              borderRadius: 10, color: "white", fontSize: 13, fontWeight: 700,
              cursor: "pointer", fontFamily: "var(--af)",
            }}>Add</button>
          </div>
          {notes.length > 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {notes.map((n, i) => (
                <div key={i} style={{ padding: "10px 14px", background: "rgba(59,130,246,0.06)", border: "1px solid rgba(59,130,246,0.15)", borderRadius: 10 }}>
                  <div style={{ fontSize: 13, color: "#CBD5E1", marginBottom: 4 }}>{n.text}</div>
                  <div style={{ fontSize: 11, color: "#64748B" }}>{n.admin} · {fmtDate(n.date)}</div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ fontSize: 13, color: "#64748B", fontStyle: "italic" }}>No notes yet.</div>
          )}
        </div>

      </div>
    </div>
  );
}

// ─── MAIN ADMIN DASHBOARD ────────────────────────────────────────────────────
export default function AdminDashboard() {
  const navigate = useNavigate();
  const [clients, setClients] = useState([]);
  const [search, setSearch] = useState("");
  const [filterBusiness, setFilterBusiness] = useState("All");
  const [filterStatus, setFilterStatus]   = useState("All");
  const [filterBudget, setFilterBudget]   = useState("All");
  const [sortBy, setSortBy]   = useState("date");
  const [sortDir, setSortDir] = useState("desc");
  const [selected, setSelected] = useState(null);
  const [activeTab, setActiveTab] = useState("clients");

  useEffect(() => {
    const admin = localStorage.getItem("adminLoggedIn");
    if (!admin) { navigate("/login"); return; }
    setClients(loadAllClients());
  }, []);

  // ── STATUS UPDATE ──────────────────────────────────────────
  const handleStatusChange = (id, status) => {
    setClients(prev => prev.map(c => c.id === id ? { ...c, status } : c));
    // Also update selected modal client
    setSelected(prev => prev?.id === id ? { ...prev, status } : prev);
  };

  // ── FILTER + SORT ──────────────────────────────────────────
  const businesses = ["All", ...Array.from(new Set(clients.map(c => c.business)))];
  const budgets    = ["All", ...Array.from(new Set(clients.map(c => c.budget)))];

  const filtered = useMemo(() => {
    let list = clients.filter(c => {
      const q = search.toLowerCase();
      const matchSearch = !q ||
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.company.toLowerCase().includes(q) ||
        c.business.toLowerCase().includes(q);
      const matchBiz    = filterBusiness === "All" || c.business === filterBusiness;
      const matchStatus = filterStatus   === "All" || c.status   === filterStatus;
      const matchBudget = filterBudget   === "All" || c.budget   === filterBudget;
      return matchSearch && matchBiz && matchStatus && matchBudget;
    });

    list.sort((a, b) => {
      let va, vb;
      if (sortBy === "date")  { va = new Date(a.submittedAt); vb = new Date(b.submittedAt); }
      else if (sortBy === "score") { va = a.score; vb = b.score; }
      else if (sortBy === "name")  { va = a.name;  vb = b.name; return sortDir === "asc" ? va.localeCompare(vb) : vb.localeCompare(va); }
      else if (sortBy === "cost")  { va = a.costMax; vb = b.costMax; }
      return sortDir === "asc" ? va - vb : vb - va;
    });
    return list;
  }, [clients, search, filterBusiness, filterStatus, filterBudget, sortBy, sortDir]);

  // ── ANALYTICS ─────────────────────────────────────────────
  const analytics = useMemo(() => {
    const total = clients.length;
    const avgScore = total ? Math.round(clients.reduce((s, c) => s + c.score, 0) / total) : 0;
    const converted = clients.filter(c => c.status === "converted").length;
    const convRate = total ? Math.round((converted / total) * 100) : 0;
    const totalRevPotMin = clients.reduce((s, c) => s + c.costMin, 0);

    const bizCount = {};
    const goalCount = {};
    const featCount = {};
    const budgetCount = {};
    const statusCount = {};

    clients.forEach(c => {
      bizCount[c.business]  = (bizCount[c.business]  || 0) + 1;
      goalCount[c.goal]     = (goalCount[c.goal]     || 0) + 1;
      budgetCount[c.budget] = (budgetCount[c.budget] || 0) + 1;
      statusCount[c.status] = (statusCount[c.status] || 0) + 1;
      c.features?.forEach(f => { featCount[f] = (featCount[f] || 0) + 1; });
    });

    const topBiz  = Object.entries(bizCount).sort((a,b) => b[1]-a[1]).map(([label,value]) => ({ label, value }));
    const topGoal = Object.entries(goalCount).sort((a,b) => b[1]-a[1]).map(([label,value]) => ({ label, value }));
    const topFeat = Object.entries(featCount).sort((a,b) => b[1]-a[1]).map(([label,value]) => ({ label, value }));
    const budgetDist = Object.entries(budgetCount).sort((a,b) => b[1]-a[1]).map(([label,value]) => ({ label, value }));

    const DONUT_COLORS = ["#3B82F6","#8B5CF6","#14B8A6","#F97316","#EAB308","#EC4899","#22C55E","#EF4444"];
    const bizDonut = topBiz.map((d, i) => ({ ...d, color: DONUT_COLORS[i % DONUT_COLORS.length] }));
    const statusDonut = Object.entries(STATUS_META).map(([key, meta]) => ({
      label: meta.label, value: statusCount[key] || 0, color: meta.color,
    }));

    return { total, avgScore, convRate, totalRevPotMin, topBiz, topGoal, topFeat, budgetDist, bizDonut, statusDonut };
  }, [clients]);

  const toggleSort = (col) => {
    if (sortBy === col) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortBy(col); setSortDir("desc"); }
  };

  const SortIcon = ({ col }) => sortBy === col
    ? <span style={{ color: "#3B82F6" }}>{sortDir === "asc" ? " ↑" : " ↓"}</span>
    : <span style={{ color: "#334155" }}> ↕</span>;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=DM+Mono:wght@400;500&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
          --af: 'Plus Jakarta Sans', sans-serif;
          --am: 'DM Mono', monospace;
          --surface: rgba(255,255,255,0.04);
          --border: rgba(255,255,255,0.07);
          --muted: #64748B;
        }
        body { background: #060e1c; }
        .ad-page {
          min-height: 100vh;
          background: #060e1c;
          font-family: var(--af);
          color: #F1F5F9;
          position: relative;
        }
        .ad-page::before {
          content: '';
          position: fixed; inset: 0;
          background:
            radial-gradient(ellipse 60% 40% at 0% 0%, rgba(99,102,241,0.08) 0%, transparent 55%),
            radial-gradient(ellipse 50% 35% at 100% 100%, rgba(20,184,166,0.06) 0%, transparent 55%);
          pointer-events: none; z-index: 0;
        }

        /* NAV */
        .ad-nav {
          position: sticky; top: 0; z-index: 200;
          height: 58px;
          display: flex; justify-content: space-between; align-items: center;
          padding: 0 28px;
          background: rgba(6,14,28,0.95);
          backdrop-filter: blur(16px);
          border-bottom: 1px solid var(--border);
        }
        .ad-nav-left { display: flex; align-items: center; gap: 12px; }
        .ad-logo {
          width: 32px; height: 32px; border-radius: 9px;
          background: linear-gradient(135deg,#6366F1,#14B8A6);
          display: flex; align-items: center; justify-content: center;
          font-weight: 800; font-size: 11px; color: white;
        }
        .ad-brand { font-weight: 700; font-size: 15px; color: white; }
        .ad-admin-chip {
          padding: 3px 10px; border-radius: 100px;
          background: rgba(99,102,241,0.15);
          border: 1px solid rgba(99,102,241,0.3);
          font-size: 11px; font-weight: 700;
          color: #A5B4FC; letter-spacing: 0.5px;
        }
        .ad-nav-right { display: flex; align-items: center; gap: 10px; }
        .ad-admin-badge {
          display: flex; align-items: center; gap: 8px;
          padding: 5px 12px 5px 5px;
          background: var(--surface); border: 1px solid var(--border);
          border-radius: 100px; font-size: 13px; color: #94A3B8;
        }
        .ad-avatar {
          width: 26px; height: 26px; border-radius: 50%;
          background: linear-gradient(135deg,#6366F1,#14B8A6);
          display: flex; align-items: center; justify-content: center;
          font-size: 11px; font-weight: 700; color: white;
        }
        .ad-btn-logout {
          padding: 7px 14px;
          background: rgba(239,68,68,0.08); border: 1px solid rgba(239,68,68,0.2);
          border-radius: 8px; color: #FCA5A5;
          font-size: 12px; font-weight: 600; cursor: pointer;
          font-family: var(--af); transition: all 0.2s;
        }
        .ad-btn-logout:hover { background: rgba(239,68,68,0.16); }

        /* BODY */
        .ad-body {
          position: relative; z-index: 1;
          max-width: 1260px; margin: 0 auto;
          padding: 28px 28px 48px;
        }

        /* HERO */
        .ad-hero { margin-bottom: 24px; }
        .ad-hero h1 {
          font-size: 26px; font-weight: 800; color: white;
          letter-spacing: -0.4px; margin-bottom: 4px;
        }
        .ad-hero h1 span { background: linear-gradient(90deg,#818CF8,#2DD4BF); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .ad-hero p { font-size: 13px; color: var(--muted); }

        /* KPI ROW */
        .ad-kpi-row {
          display: grid; grid-template-columns: repeat(5,1fr);
          gap: 14px; margin-bottom: 24px;
        }
        .ad-kpi {
          background: var(--surface); border: 1px solid var(--border);
          border-radius: 14px; padding: 18px 20px;
          transition: all 0.2s;
        }
        .ad-kpi:hover { border-color: rgba(99,102,241,0.3); background: rgba(99,102,241,0.05); }
        .ad-kpi-icon { font-size: 20px; margin-bottom: 8px; }
        .ad-kpi-val { font-size: 24px; font-weight: 800; color: white; letter-spacing: -0.5px; margin-bottom: 3px; }
        .ad-kpi-key { font-size: 12px; color: var(--muted); font-weight: 500; }

        /* TABS */
        .ad-tabs {
          display: flex; gap: 4px;
          background: rgba(255,255,255,0.03);
          border: 1px solid var(--border);
          border-radius: 12px; padding: 4px;
          width: fit-content; margin-bottom: 24px;
        }
        .ad-tab {
          padding: 9px 20px; border-radius: 9px; border: none;
          background: transparent; color: var(--muted);
          font-size: 13px; font-weight: 600; cursor: pointer;
          font-family: var(--af); display: flex; align-items: center; gap: 7px;
          transition: all 0.2s; white-space: nowrap;
        }
        .ad-tab:hover { color: #CBD5E1; background: rgba(255,255,255,0.04); }
        .ad-tab.active { background: linear-gradient(135deg,#6366F1,#14B8A6); color: white; box-shadow: 0 4px 12px rgba(99,102,241,0.3); }

        /* FILTERS */
        .ad-filters {
          display: flex; gap: 10px; align-items: center;
          flex-wrap: wrap; margin-bottom: 16px;
        }
        .ad-search {
          flex: 1; min-width: 220px;
          padding: 9px 14px 9px 36px;
          background: var(--surface); border: 1px solid var(--border);
          border-radius: 10px; color: white; font-size: 13px;
          font-family: var(--af); outline: none;
          transition: border-color 0.2s;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%2364748B' stroke-width='2'%3E%3Ccircle cx='11' cy='11' r='8'/%3E%3Cpath d='m21 21-4.35-4.35'/%3E%3C/svg%3E");
          background-repeat: no-repeat; background-position: 12px center;
        }
        .ad-search:focus { border-color: rgba(99,102,241,0.4); }
        .ad-search::placeholder { color: #475569; }
        .ad-select {
          padding: 9px 14px;
          background: var(--surface); border: 1px solid var(--border);
          border-radius: 10px; color: #94A3B8; font-size: 13px;
          font-family: var(--af); cursor: pointer; outline: none;
          transition: border-color 0.2s;
        }
        .ad-select:focus { border-color: rgba(99,102,241,0.4); }

        .ad-results-count { font-size: 12px; color: var(--muted); margin-left: auto; }

        /* TABLE */
        .ad-table-wrap { overflow-x: auto; }
        .ad-card {
          background: var(--surface); border: 1px solid var(--border);
          border-radius: 16px; overflow: hidden;
        }
        .ad-table { width: 100%; border-collapse: collapse; }
        .ad-th {
          padding: 12px 16px; text-align: left;
          font-size: 11px; font-weight: 700;
          text-transform: uppercase; letter-spacing: 0.8px;
          color: var(--muted); border-bottom: 1px solid var(--border);
          background: rgba(255,255,255,0.02);
          cursor: pointer; user-select: none; white-space: nowrap;
        }
        .ad-th:hover { color: #94A3B8; }
        .ad-tr { transition: background 0.15s; cursor: pointer; }
        .ad-tr:hover { background: rgba(99,102,241,0.06); }
        .ad-td {
          padding: 13px 16px; font-size: 13px;
          border-bottom: 1px solid rgba(255,255,255,0.03);
          vertical-align: middle;
        }
        .ad-name-cell { display: flex; align-items: center; gap: 10px; }
        .ad-mini-avatar {
          width: 32px; height: 32px; border-radius: 50%; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
          font-size: 12px; font-weight: 700; color: white;
          background: linear-gradient(135deg,#3B82F6,#6366F1);
        }
        .ad-status-badge {
          padding: 4px 10px; border-radius: 100px;
          font-size: 11px; font-weight: 700;
          white-space: nowrap;
        }
        .ad-score-pill {
          display: inline-flex; align-items: center; gap: 5px;
          font-weight: 700; font-family: var(--am); font-size: 13px;
        }
        .ad-score-bar-mini {
          width: 36px; height: 4px;
          background: rgba(255,255,255,0.07);
          border-radius: 4px; overflow: hidden; display: inline-block; vertical-align: middle;
        }
        .ad-feat-chip {
          display: inline-block;
          padding: 2px 7px; margin: 2px;
          background: rgba(99,102,241,0.12);
          border: 1px solid rgba(99,102,241,0.2);
          border-radius: 6px; font-size: 10px;
          color: #A5B4FC; white-space: nowrap;
        }
        .ad-empty {
          text-align: center; padding: 60px 20px;
          color: var(--muted); font-size: 14px;
        }

        /* ANALYTICS */
        .ad-analytics-grid {
          display: grid; grid-template-columns: 1fr 1fr 1fr;
          gap: 16px;
        }
        .ad-analytics-card {
          background: var(--surface); border: 1px solid var(--border);
          border-radius: 16px; padding: 22px;
        }
        .ad-analytics-card h4 {
          font-size: 12px; font-weight: 700;
          text-transform: uppercase; letter-spacing: 0.8px;
          color: var(--muted); margin-bottom: 18px;
        }
        .ad-donut-wrap {
          display: flex; align-items: center; gap: 16px;
        }
        .ad-donut-legend {
          display: flex; flex-direction: column; gap: 7px; flex: 1;
        }
        .ad-legend-item {
          display: flex; align-items: center; gap: 7px;
          font-size: 12px; color: #94A3B8;
        }
        .ad-legend-dot { width: 8px; height: 8px; border-radius: 2px; flex-shrink: 0; }
        .ad-legend-val { margin-left: auto; font-weight: 700; color: #CBD5E1; font-family: var(--am); }

        .ad-section-title {
          font-size: 14px; font-weight: 700; color: white;
          margin-bottom: 16px; display: flex; align-items: center; gap: 8px;
        }
        .ad-section-title::after { content: ''; flex: 1; height: 1px; background: var(--border); }
      `}</style>

      <div className="ad-page">

        {/* NAV */}
        <nav className="ad-nav">
          <div className="ad-nav-left">
            <div className="ad-logo">IT</div>
            <span className="ad-brand">SmartIT Advisor</span>
            <span className="ad-admin-chip">ADMIN</span>
          </div>
          <div className="ad-nav-right">
            <div className="ad-admin-badge">
              <div className="ad-avatar">A</div>
              admin@smartit.com
            </div>
            <button className="ad-btn-logout" onClick={() => {
              localStorage.removeItem("adminLoggedIn");
              navigate("/login");
            }}>Sign Out</button>
          </div>
        </nav>

        <div className="ad-body">

          {/* HERO */}
          <div className="ad-hero">
            <h1>Company <span>Admin Dashboard</span></h1>
            <p>Client consultation overview · SmartIT Advisor · Nepal IT & Digital Marketing Agency</p>
          </div>

          {/* KPI ROW */}
          <div className="ad-kpi-row">
            {[
              { icon: "👥", val: analytics.total,    key: "Total Consultations" },
              { icon: "🧠", val: `${analytics.avgScore}/100`, key: "Avg Readiness Score" },
              { icon: "✅", val: `${analytics.convRate}%`,    key: "Conversion Rate" },
              { icon: "💰", val: fmtNPR(analytics.totalRevPotMin), key: "Min Revenue Potential" },
              { icon: "🆕", val: clients.filter(c => c.status === "new").length, key: "New Leads" },
            ].map((k, i) => (
              <div key={i} className="ad-kpi">
                <div className="ad-kpi-icon">{k.icon}</div>
                <div className="ad-kpi-val">{k.val}</div>
                <div className="ad-kpi-key">{k.key}</div>
              </div>
            ))}
          </div>

          {/* TABS */}
          <div className="ad-tabs">
            {[
              { id: "clients",   label: "All Clients",   icon: "👥" },
              { id: "analytics", label: "Analytics",     icon: "📊" },
            ].map(t => (
              <button key={t.id} className={`ad-tab ${activeTab === t.id ? "active" : ""}`}
                onClick={() => setActiveTab(t.id)}>
                {t.icon} {t.label}
              </button>
            ))}
          </div>

          {/* ══ CLIENTS TAB ══ */}
          {activeTab === "clients" && (
            <>
              {/* Filters */}
              <div className="ad-filters">
                <input className="ad-search" placeholder="Search by name, email, company, business..." value={search} onChange={e => setSearch(e.target.value)} />
                <select className="ad-select" value={filterBusiness} onChange={e => setFilterBusiness(e.target.value)}>
                  {businesses.map(b => <option key={b} value={b}>{b === "All" ? "All Business Types" : b}</option>)}
                </select>
                <select className="ad-select" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
                  <option value="All">All Statuses</option>
                  {Object.entries(STATUS_META).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                </select>
                <select className="ad-select" value={filterBudget} onChange={e => setFilterBudget(e.target.value)}>
                  {budgets.map(b => <option key={b} value={b}>{b === "All" ? "All Budgets" : b}</option>)}
                </select>
                <span className="ad-results-count">{filtered.length} result{filtered.length !== 1 ? "s" : ""}</span>
              </div>

              {/* Table */}
              <div className="ad-card">
                <div className="ad-table-wrap">
                  <table className="ad-table">
                    <thead>
                      <tr>
                        <th className="ad-th" onClick={() => toggleSort("name")}>Client <SortIcon col="name" /></th>
                        <th className="ad-th">Business</th>
                        <th className="ad-th">Goal</th>
                        <th className="ad-th">Budget</th>
                        <th className="ad-th">Features</th>
                        <th className="ad-th" onClick={() => toggleSort("score")}>Score <SortIcon col="score" /></th>
                        <th className="ad-th">Recommendation</th>
                        <th className="ad-th" onClick={() => toggleSort("cost")}>Est. Cost <SortIcon col="cost" /></th>
                        <th className="ad-th">Status</th>
                        <th className="ad-th" onClick={() => toggleSort("date")}>Date <SortIcon col="date" /></th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.length === 0 ? (
                        <tr><td colSpan={10} className="ad-empty">No clients match your filters.</td></tr>
                      ) : filtered.map(c => {
                        const sm = STATUS_META[c.status] || STATUS_META.new;
                        const sc = SCORE_COLOR(c.score);
                        return (
                          <tr key={c.id} className="ad-tr" onClick={() => setSelected(c)}>
                            <td className="ad-td">
                              <div className="ad-name-cell">
                                <div className="ad-mini-avatar">{c.name[0]}</div>
                                <div>
                                  <div style={{ fontWeight: 600, color: "white" }}>{c.name}</div>
                                  <div style={{ fontSize: 11, color: "var(--muted)" }}>{c.email}</div>
                                </div>
                              </div>
                            </td>
                            <td className="ad-td" style={{ color: "#94A3B8" }}>{c.business}</td>
                            <td className="ad-td" style={{ color: "#94A3B8" }}>{c.goal}</td>
                            <td className="ad-td" style={{ color: "#94A3B8", fontFamily: "var(--am)", fontSize: 12 }}>{c.budget}</td>
                            <td className="ad-td">
                              {c.features?.slice(0, 3).map((f, i) => <span key={i} className="ad-feat-chip">{f}</span>)}
                              {c.features?.length > 3 && <span className="ad-feat-chip">+{c.features.length - 3}</span>}
                            </td>
                            <td className="ad-td">
                              <span className="ad-score-pill" style={{ color: sc }}>
                                {c.score}
                                <div className="ad-score-bar-mini">
                                  <div style={{ height: "100%", width: `${c.score}%`, background: sc, borderRadius: 4 }} />
                                </div>
                              </span>
                            </td>
                            <td className="ad-td" style={{ color: "#60A5FA", fontSize: 12, maxWidth: 160 }}>{c.recommendation}</td>
                            <td className="ad-td" style={{ fontFamily: "var(--am)", fontSize: 11, color: "#34D399", whiteSpace: "nowrap" }}>
                              {fmtNPR(c.costMin)}–{fmtNPR(c.costMax)}
                            </td>
                            <td className="ad-td">
                              <span className="ad-status-badge" style={{ color: sm.color, background: sm.bg }}>{sm.label}</span>
                            </td>
                            <td className="ad-td" style={{ color: "var(--muted)", fontSize: 12, whiteSpace: "nowrap" }}>{fmtDate(c.submittedAt)}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* ══ ANALYTICS TAB ══ */}
          {activeTab === "analytics" && (
            <>
              <div className="ad-section-title">📊 Business Intelligence</div>
              <div className="ad-analytics-grid" style={{ marginBottom: 20 }}>

                {/* Business Type Donut */}
                <div className="ad-analytics-card">
                  <h4>Business Type Distribution</h4>
                  <div className="ad-donut-wrap">
                    <DonutChart data={analytics.bizDonut} />
                    <div className="ad-donut-legend">
                      {analytics.bizDonut.map((d, i) => (
                        <div key={i} className="ad-legend-item">
                          <div className="ad-legend-dot" style={{ background: d.color }} />
                          <span>{d.label}</span>
                          <span className="ad-legend-val">{d.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Status Donut */}
                <div className="ad-analytics-card">
                  <h4>Lead Status Breakdown</h4>
                  <div className="ad-donut-wrap">
                    <DonutChart data={analytics.statusDonut.filter(d => d.value > 0)} />
                    <div className="ad-donut-legend">
                      {analytics.statusDonut.filter(d => d.value > 0).map((d, i) => (
                        <div key={i} className="ad-legend-item">
                          <div className="ad-legend-dot" style={{ background: d.color }} />
                          <span>{d.label}</span>
                          <span className="ad-legend-val">{d.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Budget Distribution */}
                <div className="ad-analytics-card">
                  <h4>Budget Range Distribution</h4>
                  <BarChart data={analytics.budgetDist} color={i => ["#3B82F6","#8B5CF6","#14B8A6","#F97316"][i % 4]} />
                </div>

              </div>

              <div className="ad-analytics-grid">
                {/* Top Goals */}
                <div className="ad-analytics-card">
                  <h4>Most Common Goals</h4>
                  <BarChart data={analytics.topGoal} color="#6366F1" />
                </div>

                {/* Most Requested Features */}
                <div className="ad-analytics-card">
                  <h4>Most Requested Features</h4>
                  <BarChart data={analytics.topFeat} color="#14B8A6" />
                </div>

                {/* Summary stats */}
                <div className="ad-analytics-card">
                  <h4>Key Performance Indicators</h4>
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    {[
                      { label: "Total Consultations",  val: analytics.total,    color: "#60A5FA" },
                      { label: "Average Score",         val: `${analytics.avgScore}/100`, color: "#22C55E" },
                      { label: "Conversion Rate",       val: `${analytics.convRate}%`,    color: "#F59E0B" },
                      { label: "New Leads",             val: clients.filter(c => c.status === "new").length, color: "#3B82F6" },
                      { label: "In Progress",           val: clients.filter(c => c.status === "in_progress").length, color: "#8B5CF6" },
                      { label: "Converted Clients",     val: clients.filter(c => c.status === "converted").length, color: "#22C55E" },
                    ].map((item, i) => (
                      <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 12px", background: "rgba(255,255,255,0.03)", borderRadius: 8 }}>
                        <span style={{ fontSize: 13, color: "#94A3B8" }}>{item.label}</span>
                        <span style={{ fontSize: 15, fontWeight: 800, color: item.color, fontFamily: "var(--am)" }}>{item.val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

        </div>
      </div>

      {/* CLIENT DETAIL MODAL */}
      {selected && (
        <ClientModal
          client={selected}
          onClose={() => setSelected(null)}
          onStatusChange={handleStatusChange}
        />
      )}
    </>
  );
}