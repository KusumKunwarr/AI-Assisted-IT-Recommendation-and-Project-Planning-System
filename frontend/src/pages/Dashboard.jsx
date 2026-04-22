import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

// ─── RECOMMENDATION ENGINE ───────────────────────────────────────────────────
const ENGINE = {
  services: {
    "E-commerce": {
      primary: "E-Commerce Web Platform",
      description: "A fully integrated online store with product catalog, cart, checkout, and order management tailored for Nepal's digital market.",
      services: ["Custom E-Commerce Website", "Payment Gateway Integration (eSewa / Khalti / ConnectIPS)", "Inventory Management System", "Mobile-Responsive Storefront", "Admin Dashboard & Analytics"],
      why: "With 48% of Nepali businesses lacking an online presence, an e-commerce platform directly addresses market gaps and enables 24/7 revenue generation beyond physical store hours.",
      kpis: ["Expected 30–60% increase in customer reach", "Reduce order processing time by ~70%", "Enable nationwide delivery & digital payments"],
    },
    "Healthcare": {
      primary: "Healthcare Digital Platform",
      description: "A secure, HIPAA-aligned patient management and telemedicine system built for Nepal's growing healthcare digitalization needs.",
      services: ["Patient Appointment Booking System", "Electronic Health Records (EHR)", "Telemedicine / Video Consultation Module", "Secure Cloud Data Storage", "SMS/Email Notification System"],
      why: "Nepal's healthcare sector faces critical gaps in patient data management. Digital platforms reduce administrative burden by up to 40% and improve patient outcomes through timely care coordination.",
      kpis: ["Reduce appointment no-shows by ~35%", "Digitize patient records for instant retrieval", "Enable remote consultations across provinces"],
    },
    "Education": {
      primary: "EdTech Learning Management System",
      description: "A comprehensive Learning Management System (LMS) supporting online courses, student tracking, and interactive content for Nepal's education sector.",
      services: ["LMS Web Platform (Course Builder)", "Mobile App for Students", "Live Class & Video Streaming", "Student Progress Analytics", "Certificate & Assessment Module"],
      why: "Nepal's education sector is rapidly embracing digital tools post-pandemic. An LMS bridges the urban-rural education divide and enables scalable learning beyond physical classrooms.",
      kpis: ["Reach students across all 7 provinces", "Reduce per-student cost by 40% vs. physical delivery", "Enable 24/7 self-paced learning"],
    },
    "Restaurant": {
      primary: "Restaurant Digital Ordering System",
      description: "An end-to-end digital ordering, reservation, and loyalty platform for Nepal's food & hospitality businesses.",
      services: ["Online Menu & Ordering Website", "Mobile App for Orders & Reservations", "Kitchen Display System (KDS)", "Loyalty & Rewards Program", "Delivery Partner Integration (Foodmandu / Bhoj Deals)"],
      why: "Nepal's food delivery market grew 300%+ post-2020. Restaurants without digital ordering lose significant revenue to competitors on delivery platforms.",
      kpis: ["Increase table turnover by ~25%", "Reduce order errors by 80% via digital KDS", "Build repeat customer base through loyalty points"],
    },
    "Startup": {
      primary: "MVP Digital Product Development",
      description: "A lean, scalable MVP (Minimum Viable Product) tailored to validate your startup concept in Nepal's emerging digital market.",
      services: ["Product Strategy & Wireframing", "MVP Web Application", "User Authentication & Onboarding", "Basic Analytics Dashboard", "Cloud Infrastructure Setup (AWS/Azure)"],
      why: "70% of digital transformation projects fail due to lack of planning. A structured MVP approach helps Nepali startups validate ideas quickly with minimal investment before scaling.",
      kpis: ["Launch to market in 8–12 weeks", "Validate core assumptions before full investment", "Reduce development risk by 60%"],
    },
    "Corporate": {
      primary: "Enterprise Digital Transformation Suite",
      description: "A comprehensive enterprise platform with automation workflows, BI dashboards, and integrated communication tools for Nepal's corporate sector.",
      services: ["Enterprise Resource Planning (ERP) Module", "Business Intelligence Dashboard", "Workflow Automation System", "Internal CRM & Client Portal", "API Integration with existing systems"],
      why: "Nepali enterprises still rely heavily on manual processes. Digitizing operations can reduce operational costs by 25–35% and improve decision-making speed by 5×.",
      kpis: ["Automate 60%+ of repetitive tasks", "Centralize data across departments", "Improve reporting accuracy by ~90%"],
    },
    "Salon": {
      primary: "Salon Management & Booking Platform",
      description: "A smart booking, client management, and loyalty platform for Nepal's beauty and personal care industry.",
      services: ["Online Appointment Booking System", "Staff Schedule Management", "Client Profile & History Tracking", "Loyalty Rewards & Promotions", "Instagram / Social Media Integration"],
      why: "Nepal's beauty industry is growing 15% annually but most salons still rely on phone bookings and manual records, creating inefficiencies and customer drop-off.",
      kpis: ["Reduce no-shows by 40% with automated reminders", "Increase repeat bookings by 30%", "Save 2–3 hours/day on scheduling"],
    },
    "Other": {
      primary: "Custom Digital Solution",
      description: "A bespoke digital platform designed around your unique business model and Nepal market requirements.",
      services: ["Discovery & Requirements Workshop", "Custom Web Application", "Mobile App (if required)", "Integration with third-party tools", "Training & Post-launch Support"],
      why: "Every business has unique needs. A custom solution ensures your digital platform fits your workflow precisely rather than forcing your business into a generic template.",
      kpis: ["Purpose-built for your specific workflows", "Scalable architecture for future growth", "Full ownership of codebase & data"],
    },
  },

  goals: {
    "Increase Sales": {
      addons: ["Conversion Rate Optimization (CRO)", "Digital Marketing & SEO", "Abandoned Cart Recovery", "Upselling & Cross-sell Engine"],
      insight: "Sales-focused digital systems in Nepal show average revenue uplift of 25–45% within the first 6 months when paired with targeted digital marketing.",
    },
    "Automation": {
      addons: ["AI Chatbot (24/7 Support)", "Automated Email/SMS Workflows", "Invoice & Billing Automation", "Inventory Auto-Reorder System"],
      insight: "Automation reduces manual workload by 50–70%, allowing your team to focus on high-value tasks. Particularly impactful for SMEs in Nepal with limited staff.",
    },
    "Brand Growth": {
      addons: ["Brand Identity Design", "Social Media Management Tools", "Content Management System (CMS)", "PR & Media Kit Module"],
      insight: "Strong digital brand presence increases customer trust by 3× in Nepal's online market where consumers increasingly research businesses online before purchasing.",
    },
    "Online Presence": {
      addons: ["SEO-Optimized Website", "Google My Business Setup", "Local Directory Listings", "Review Management System"],
      insight: "With 48% of Nepali businesses lacking websites, establishing online presence now gives you first-mover advantage in your local market segment.",
    },
    "Customer Engagement": {
      addons: ["CRM System", "Loyalty & Rewards Program", "Push Notification System", "Customer Feedback & NPS Tools"],
      insight: "Engaged customers spend 23% more on average. In Nepal's relationship-driven market, digital engagement tools can replicate and scale the personal touch of traditional business.",
    },
    "Mobile App": {
      addons: ["Native iOS & Android App", "Push Notifications", "Offline Mode Support", "App Store Optimization (ASO)"],
      insight: "Nepal has 12M+ smartphone users with mobile internet penetration growing 18% YoY. A mobile app positions your business at the fingertips of your target customers.",
    },
  },

  budgets: {
    "Under $5k": {
      scope: "Essential Digital Presence",
      nprRange: "NPR 5,50,000 – 7,00,000",
      recommendation: "Focus on a single high-impact deliverable: a professional website or booking system with basic analytics. Avoid over-engineering at this stage.",
      phases: 2,
      weeks: 6,
    },
    "$5k – $15k": {
      scope: "Solid Starter Package",
      nprRange: "NPR 7,00,000 – 21,00,000",
      recommendation: "Build a robust web platform with 2–3 core features, mobile-responsive design, and basic automation. Include one integration (payment or CRM).",
      phases: 3,
      weeks: 10,
    },
    "$15k – $50k": {
      scope: "Full-Featured Build",
      nprRange: "NPR 21,00,000 – 70,00,000",
      recommendation: "Develop a complete platform with web + mobile app, AI features, advanced analytics, and scalable cloud infrastructure. Suitable for market-ready products.",
      phases: 5,
      weeks: 16,
    },
    "Flexible": {
      scope: "Best-Fit Solution",
      nprRange: "Custom Quoted",
      recommendation: "With flexible budget, prioritize outcomes over costs. Start with an MVP, validate with real users, then invest in scaling what works.",
      phases: 4,
      weeks: 12,
    },
  },

  features: {
    "Website": { cost: "NPR 80,000 – 2,00,000", time: "3–5 weeks", priority: "High" },
    "Mobile App": { cost: "NPR 1,50,000 – 4,00,000", time: "6–10 weeks", priority: "Medium" },
    "AI Chatbot": { cost: "NPR 60,000 – 1,50,000", time: "2–4 weeks", priority: "High" },
    "Payments": { cost: "NPR 30,000 – 80,000", time: "1–2 weeks", priority: "High" },
    "Dashboard": { cost: "NPR 50,000 – 1,20,000", time: "2–3 weeks", priority: "Medium" },
    "SEO": { cost: "NPR 20,000 – 60,000/mo", time: "Ongoing", priority: "High" },
    "Cloud Hosting": { cost: "NPR 15,000 – 40,000/yr", time: "1 week", priority: "Essential" },
  },
};

const computeScore = (d) => {
  let score = 0;
  if (d.business && d.business !== "Other") score += 20;
  else if (d.business === "Other") score += 10;
  if (d.goal) score += 20;
  const budgetScores = { "Under $5k": 10, "$5k – $15k": 15, "$15k – $50k": 25, "Flexible": 20 };
  score += budgetScores[d.budget] || 0;
  score += Math.min((d.features?.length || 0) * 5, 25);
  if (d.extra && d.extra.length > 10) score += 10;
  return Math.min(score, 95);
};

const getScoreLabel = (s) => {
  if (s >= 80) return { label: "Excellent Readiness", color: "#22C55E", bg: "rgba(34,197,94,0.1)" };
  if (s >= 60) return { label: "Strong Foundation", color: "#3B82F6", bg: "rgba(59,130,246,0.1)" };
  if (s >= 40) return { label: "Moderate Readiness", color: "#F59E0B", bg: "rgba(245,158,11,0.1)" };
  return { label: "Early Stage", color: "#EF4444", bg: "rgba(239,68,68,0.1)" };
};

// ─── MAIN COMPONENT ──────────────────────────────────────────────────────────
export default function Dashboard() {
  const navigate = useNavigate();
  const printRef = useRef(null);

  const [name, setName] = useState("");
  const [data, setData] = useState({});
  const [score, setScore] = useState(0);
  const [activeTab, setActiveTab] = useState("overview");
  const [hoveredPhase, setHoveredPhase] = useState(null);
  const [hoveredTech, setHoveredTech] = useState(null);
  const [hoveredCost, setHoveredCost] = useState(null);
  const [scoreAnimated, setScoreAnimated] = useState(0);
  const [expandedRec, setExpandedRec] = useState(true);
  const [downloading, setDownloading] = useState(false);

  const rec = ENGINE.services[data.business] || ENGINE.services["Other"];
  const goalData = ENGINE.goals[data.goal] || null;
  const budgetData = ENGINE.budgets[data.budget] || null;

  useEffect(() => {
    const userName = localStorage.getItem("userName");
    const saved = JSON.parse(localStorage.getItem("questionnaireData")) || {};
    if (!userName) navigate("/login");
    setName(userName || "User");
    setData(saved);
    const s = computeScore(saved);
    setScore(s);
    let current = 0;
    const step = s / 60;
    const timer = setInterval(() => {
      current += step;
      if (current >= s) { setScoreAnimated(s); clearInterval(timer); }
      else setScoreAnimated(Math.round(current));
    }, 16);
    return () => clearInterval(timer);
  }, []);

  // ── PROJECT PLAN ─────────────────────────────────────────────────────────
  const weeks = budgetData?.weeks || 8;
  const projectPlan = [
    { phase: "Discovery & Analysis", start: 1, end: Math.ceil(weeks * 0.15) || 1, color: "#3B82F6", icon: "🔍" },
    { phase: "UI/UX Design", start: Math.ceil(weeks * 0.12), end: Math.ceil(weeks * 0.38), color: "#8B5CF6", icon: "🎨" },
    { phase: "Frontend Development", start: Math.ceil(weeks * 0.30), end: Math.ceil(weeks * 0.65), color: "#14B8A6", icon: "⚛️" },
    { phase: "Backend & API", start: Math.ceil(weeks * 0.38), end: Math.ceil(weeks * 0.75), color: "#F97316", icon: "🖥️" },
    { phase: "AI / Integrations", start: Math.ceil(weeks * 0.55), end: Math.ceil(weeks * 0.85), color: "#EAB308", icon: "🤖" },
    { phase: "Testing & QA", start: Math.ceil(weeks * 0.70), end: Math.ceil(weeks * 0.95), color: "#22C55E", icon: "✅" },
    { phase: "Launch & Handover", start: weeks, end: weeks, color: "#EF4444", icon: "🚀" },
  ].map(p => ({
    ...p,
    start: Math.max(1, Math.min(p.start, weeks)),
    end: Math.max(1, Math.min(p.end, weeks)),
  }));

  const WEEK_COLS = Array.from({ length: weeks }, (_, i) => i + 1);
  const COL_W = Math.max(44, Math.floor(600 / weeks));
  const LABEL_W = 180;
  const ROW_H = 46;
  const HDR_H = 38;
  const BAR_H = 22;

  // ── TECH STACK ────────────────────────────────────────────────────────────
  const techStack = (() => {
    const base = [
      { layer: "Frontend", tech: "React.js + Vite", desc: "Fast, component-driven UI", icon: "⚛️", color: "#61DAFB" },
      { layer: "Backend", tech: data.budget === "Under $5k" ? "Node.js / Express" : "Node.js + Python Flask", desc: "REST API & business logic", icon: "🖥️", color: "#68A063" },
      { layer: "Database", tech: data.features?.includes("Payments") ? "PostgreSQL + Redis" : "MongoDB", desc: "Scalable data storage", icon: "🗄️", color: "#4DB33D" },
      { layer: "Cloud / Hosting", tech: data.budget === "Under $5k" ? "DigitalOcean / Vercel" : "AWS (EC2 + S3 + CloudFront)", desc: "Nepal-optimized CDN routing", icon: "☁️", color: "#FF9900" },
      { layer: "Authentication", tech: "JWT + OAuth2.0", desc: "Secure session management", icon: "🔐", color: "#F59E0B" },
    ];
    if (data.features?.includes("AI Chatbot")) base.push({ layer: "AI Engine", tech: "Python (LangChain / OpenAI API)", desc: "NLP chatbot + recommendations", icon: "🤖", color: "#A78BFA" });
    if (data.features?.includes("Mobile App")) base.push({ layer: "Mobile", tech: "React Native", desc: "iOS & Android from one codebase", icon: "📱", color: "#0EA5E9" });
    if (data.features?.includes("Payments")) base.push({ layer: "Payments", tech: "eSewa API + Khalti SDK", desc: "Nepal-native payment gateways", icon: "💳", color: "#22C55E" });
    return base;
  })();

  // ── COST ESTIMATION ───────────────────────────────────────────────────────
  const costItems = (() => {
    const items = [];
    if (data.features?.includes("Website") || !data.features?.length) items.push({ item: "Website Development", range: "NPR 80,000 – 2,00,000", pct: 18 });
    if (data.features?.includes("Mobile App")) items.push({ item: "Mobile App (iOS + Android)", range: "NPR 1,50,000 – 4,00,000", pct: 28 });
    if (data.features?.includes("AI Chatbot")) items.push({ item: "AI Chatbot Integration", range: "NPR 60,000 – 1,50,000", pct: 14 });
    if (data.features?.includes("Payments")) items.push({ item: "Payment Gateway Setup", range: "NPR 30,000 – 80,000", pct: 7 });
    if (data.features?.includes("Dashboard")) items.push({ item: "Analytics Dashboard", range: "NPR 50,000 – 1,20,000", pct: 11 });
    if (data.features?.includes("SEO")) items.push({ item: "SEO & Digital Marketing", range: "NPR 20,000 – 60,000/mo", pct: 9 });
    if (data.features?.includes("Cloud Hosting")) items.push({ item: "Cloud Hosting (1 Year)", range: "NPR 15,000 – 40,000", pct: 5 });
    items.push({ item: "UI/UX Design", range: "NPR 40,000 – 1,00,000", pct: 10 });
    items.push({ item: "QA & Testing", range: "NPR 20,000 – 50,000", pct: 6 });
    return items;
  })();

  const totalMin = budgetData?.nprRange?.split("–")[0]?.trim() || "NPR 2,00,000";
  const totalMax = budgetData?.nprRange?.split("–")[1]?.trim() || "NPR 5,00,000";

  // ── DOWNLOAD ──────────────────────────────────────────────────────────────
  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      window.print();
      setDownloading(false);
    }, 300);
  };

  const scoreInfo = getScoreLabel(score);
  const tabs = [
    { id: "overview", label: "Overview", icon: "📊" },
    { id: "recommendation", label: "Recommendation", icon: "🎯" },
    { id: "timeline", label: "Timeline", icon: "📅" },
    { id: "techcost", label: "Tech & Cost", icon: "💻" },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=DM+Mono:wght@400;500&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #07101f; }
        :root {
          --blue: #3B82F6;
          --indigo: #6366F1;
          --teal: #14B8A6;
          --surface: rgba(255,255,255,0.04);
          --border: rgba(255,255,255,0.08);
          --text: #F1F5F9;
          --muted: #64748B;
          --font: 'Plus Jakarta Sans', sans-serif;
          --mono: 'DM Mono', monospace;
        }

        .db-page {
          min-height: 100vh;
          background: #07101f;
          font-family: var(--font);
          color: var(--text);
          position: relative;
        }

        /* mesh background */
        .db-page::before {
          content: '';
          position: fixed;
          inset: 0;
          background:
            radial-gradient(ellipse 80% 50% at 10% 0%, rgba(59,130,246,0.08) 0%, transparent 60%),
            radial-gradient(ellipse 60% 40% at 90% 100%, rgba(99,102,241,0.07) 0%, transparent 60%);
          pointer-events: none;
          z-index: 0;
        }

        /* NAVBAR */
        .db-nav {
          position: sticky;
          top: 0;
          z-index: 100;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 32px;
          height: 60px;
          background: rgba(7,16,31,0.92);
          backdrop-filter: blur(16px);
          border-bottom: 1px solid var(--border);
        }
        .db-nav-left { display: flex; align-items: center; gap: 12px; }
        .db-logo { width: 34px; height: 34px; border-radius: 9px; background: linear-gradient(135deg, #3B82F6, #6366F1); display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 12px; color: white; }
        .db-brand { font-weight: 700; font-size: 15px; color: white; letter-spacing: -0.2px; }
        .db-nav-right { display: flex; align-items: center; gap: 10px; }
        .db-badge-user {
          display: flex; align-items: center; gap: 8px;
          padding: 6px 12px 6px 6px;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 100px;
          font-size: 13px; color: #CBD5E1;
        }
        .db-avatar { width: 26px; height: 26px; border-radius: 50%; background: linear-gradient(135deg, #3B82F6, #8B5CF6); display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; color: white; }
        .db-btn-logout {
          padding: 7px 14px;
          background: rgba(239,68,68,0.1);
          border: 1px solid rgba(239,68,68,0.25);
          color: #FCA5A5;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          font-family: var(--font);
          transition: all 0.2s;
        }
        .db-btn-logout:hover { background: rgba(239,68,68,0.2); color: #FEE2E2; }

        /* HERO */
        .db-hero {
          position: relative;
          padding: 36px 32px 0;
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 24px;
          max-width: 1200px;
          margin: 0 auto;
          z-index: 1;
        }
        .db-hero-left h1 {
          font-size: 28px;
          font-weight: 800;
          letter-spacing: -0.5px;
          color: white;
          margin-bottom: 4px;
        }
        .db-hero-left h1 span { background: linear-gradient(90deg, #60A5FA, #818CF8); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .db-hero-left p { font-size: 14px; color: var(--muted); }
        .db-hero-meta { display: flex; gap: 10px; margin-top: 14px; flex-wrap: wrap; }
        .db-chip {
          display: flex; align-items: center; gap: 6px;
          padding: 5px 12px;
          border-radius: 100px;
          font-size: 12px;
          font-weight: 600;
          border: 1px solid var(--border);
          background: var(--surface);
          color: #94A3B8;
        }
        .db-chip-dot { width: 6px; height: 6px; border-radius: 50%; }

        /* SCORE CARD */
        .db-score-row {
          position: relative;
          z-index: 1;
          max-width: 1200px;
          margin: 24px auto 0;
          padding: 0 32px;
          display: grid;
          grid-template-columns: 280px 1fr 1fr 1fr;
          gap: 16px;
        }
        .db-score-main {
          background: linear-gradient(135deg, rgba(59,130,246,0.15), rgba(99,102,241,0.1));
          border: 1px solid rgba(59,130,246,0.25);
          border-radius: 16px;
          padding: 22px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .db-score-num {
          font-size: 52px;
          font-weight: 800;
          letter-spacing: -2px;
          line-height: 1;
          background: linear-gradient(90deg, #60A5FA, #818CF8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .db-score-label { font-size: 11px; font-weight: 700; letter-spacing: 1.2px; text-transform: uppercase; }
        .db-score-bar { height: 6px; background: rgba(255,255,255,0.08); border-radius: 6px; overflow: hidden; }
        .db-score-fill { height: 100%; background: linear-gradient(90deg, #3B82F6, #6366F1); border-radius: 6px; transition: width 1s cubic-bezier(0.4,0,0.2,1); }
        .db-kpi-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 20px 22px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          transition: border-color 0.2s, background 0.2s;
        }
        .db-kpi-card:hover { border-color: rgba(59,130,246,0.3); background: rgba(59,130,246,0.05); }
        .db-kpi-icon { font-size: 22px; }
        .db-kpi-value { font-size: 22px; font-weight: 800; color: white; letter-spacing: -0.5px; }
        .db-kpi-key { font-size: 12px; color: var(--muted); font-weight: 500; }

        /* TABS */
        .db-tabs-wrap {
          position: relative; z-index: 1;
          max-width: 1200px;
          margin: 28px auto 0;
          padding: 0 32px;
        }
        .db-tabs {
          display: flex;
          gap: 4px;
          background: rgba(255,255,255,0.03);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 4px;
          width: fit-content;
        }
        .db-tab {
          padding: 9px 18px;
          border-radius: 9px;
          border: none;
          background: transparent;
          color: var(--muted);
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          font-family: var(--font);
          display: flex; align-items: center; gap: 7px;
          transition: all 0.2s;
          white-space: nowrap;
        }
        .db-tab:hover { color: #CBD5E1; background: rgba(255,255,255,0.04); }
        .db-tab.active { background: linear-gradient(135deg, #3B82F6, #6366F1); color: white; box-shadow: 0 4px 12px rgba(59,130,246,0.3); }

        /* CONTENT */
        .db-content {
          position: relative; z-index: 1;
          max-width: 1200px;
          margin: 24px auto 0;
          padding: 0 32px 32px;
        }

        /* SECTION */
        .db-section { margin-bottom: 24px; }
        .db-section-title {
          font-size: 16px;
          font-weight: 700;
          color: white;
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .db-section-title::after { content: ''; flex: 1; height: 1px; background: var(--border); }

        /* CARD */
        .db-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 24px;
          transition: border-color 0.2s;
        }
        .db-card:hover { border-color: rgba(59,130,246,0.2); }

        /* RECOMMENDATION */
        .rec-hero {
          background: linear-gradient(135deg, rgba(59,130,246,0.12) 0%, rgba(99,102,241,0.08) 100%);
          border: 1px solid rgba(59,130,246,0.25);
          border-radius: 20px;
          padding: 28px;
          margin-bottom: 20px;
          position: relative;
          overflow: hidden;
        }
        .rec-hero::before {
          content: '';
          position: absolute;
          top: -40px; right: -40px;
          width: 200px; height: 200px;
          background: radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%);
          pointer-events: none;
        }
        .rec-tag {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 4px 12px;
          background: rgba(59,130,246,0.2);
          border: 1px solid rgba(59,130,246,0.3);
          border-radius: 100px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.8px;
          text-transform: uppercase;
          color: #93C5FD;
          margin-bottom: 12px;
        }
        .rec-title { font-size: 22px; font-weight: 800; color: white; margin-bottom: 8px; letter-spacing: -0.3px; }
        .rec-desc { font-size: 14px; color: #94A3B8; line-height: 1.7; max-width: 700px; }
        .rec-why-box {
          margin-top: 16px;
          padding: 14px 16px;
          background: rgba(20,184,166,0.08);
          border: 1px solid rgba(20,184,166,0.2);
          border-radius: 10px;
          font-size: 13px;
          color: #5EEAD4;
          line-height: 1.6;
        }
        .rec-why-box strong { color: #2DD4BF; }

        .rec-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 20px; }
        .rec-services-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 22px;
        }
        .rec-services-card h4 { font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px; color: var(--muted); margin-bottom: 14px; }
        .rec-service-item {
          display: flex; align-items: flex-start; gap: 10px;
          padding: 10px 0;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          font-size: 13px;
          color: #CBD5E1;
        }
        .rec-service-item:last-child { border-bottom: none; }
        .rec-service-num {
          width: 22px; height: 22px; border-radius: 6px;
          background: rgba(59,130,246,0.2);
          border: 1px solid rgba(59,130,246,0.3);
          display: flex; align-items: center; justify-content: center;
          font-size: 10px; font-weight: 700; color: #60A5FA;
          flex-shrink: 0;
        }

        .rec-kpi-item {
          display: flex; align-items: center; gap: 10px;
          padding: 10px 12px;
          background: rgba(34,197,94,0.05);
          border: 1px solid rgba(34,197,94,0.15);
          border-radius: 10px;
          margin-bottom: 8px;
          font-size: 13px;
          color: #86EFAC;
        }

        .addon-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
        .addon-item {
          padding: 10px 14px;
          background: rgba(99,102,241,0.08);
          border: 1px solid rgba(99,102,241,0.2);
          border-radius: 10px;
          font-size: 12px;
          color: #A5B4FC;
          font-weight: 500;
          display: flex; align-items: center; gap: 8px;
        }
        .addon-item::before { content: '+'; color: #6366F1; font-weight: 700; }

        .insight-box {
          padding: 16px 18px;
          background: rgba(245,158,11,0.07);
          border: 1px solid rgba(245,158,11,0.2);
          border-radius: 12px;
          font-size: 13px;
          color: #FCD34D;
          line-height: 1.7;
          margin-top: 8px;
        }
        .insight-box::before { content: '💡 '; }

        /* BUDGET BOX */
        .budget-box {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 14px;
          padding: 20px;
          background: linear-gradient(135deg, rgba(234,179,8,0.08), rgba(245,158,11,0.04));
          border: 1px solid rgba(234,179,8,0.2);
          border-radius: 16px;
          margin-bottom: 20px;
        }
        .budget-item-label { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px; color: var(--muted); margin-bottom: 5px; }
        .budget-item-value { font-size: 16px; font-weight: 700; color: #FCD34D; }

        /* FEATURES TABLE */
        .feat-row {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr auto;
          gap: 12px;
          padding: 12px 16px;
          border-radius: 10px;
          align-items: center;
          font-size: 13px;
          transition: background 0.15s;
        }
        .feat-row:hover { background: rgba(255,255,255,0.03); }
        .feat-row-header { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px; color: var(--muted); padding: 8px 16px; }
        .priority-badge {
          padding: 3px 8px;
          border-radius: 100px;
          font-size: 10px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          width: fit-content;
        }

        /* GANTT */
        .gantt-wrap { overflow-x: auto; padding-bottom: 8px; }
        .gantt-legend { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 16px; padding-top: 14px; border-top: 1px solid var(--border); }
        .gantt-legend-item { display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--muted); cursor: default; transition: opacity 0.2s; }
        .gantt-legend-dot { width: 10px; height: 10px; border-radius: 3px; }

        /* TABLE */
        .db-table { width: 100%; border-collapse: collapse; }
        .db-th { text-align: left; padding: 10px 14px; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px; color: var(--muted); border-bottom: 1px solid var(--border); }
        .db-td { padding: 12px 14px; font-size: 13px; border-bottom: 1px solid rgba(255,255,255,0.04); vertical-align: middle; }
        .db-tr { transition: background 0.15s; }
        .db-tr:hover { background: rgba(255,255,255,0.03); }

        /* MINI BAR */
        .mini-bar-track { height: 4px; background: rgba(255,255,255,0.07); border-radius: 4px; overflow: hidden; width: 60px; display: inline-block; vertical-align: middle; margin-right: 6px; }
        .mini-bar-fill { height: 100%; border-radius: 4px; transition: width 0.4s ease; }

        /* FOOTER */
        .db-footer {
          position: relative; z-index: 1;
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px 32px 40px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid var(--border);
          gap: 16px;
          flex-wrap: wrap;
        }
        .db-footer-note { font-size: 12px; color: var(--muted); line-height: 1.6; max-width: 500px; }
        .db-footer-note strong { color: #94A3B8; }
        .db-footer-actions { display: flex; gap: 10px; }

        .btn-download {
          display: flex; align-items: center; gap: 8px;
          padding: 11px 22px;
          background: linear-gradient(135deg, #3B82F6, #6366F1);
          border: none;
          border-radius: 10px;
          color: white;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          font-family: var(--font);
          transition: all 0.2s;
          box-shadow: 0 4px 14px rgba(59,130,246,0.3);
        }
        .btn-download:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(59,130,246,0.4); }
        .btn-download:disabled { opacity: 0.7; cursor: default; transform: none; }

        .btn-new {
          display: flex; align-items: center; gap: 8px;
          padding: 11px 20px;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 10px;
          color: #94A3B8;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          font-family: var(--font);
          transition: all 0.2s;
        }
        .btn-new:hover { border-color: rgba(255,255,255,0.15); color: white; }

        /* 2-col layout */
        .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        .three-col { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; }

        /* PRINT */
        @media print {
          .db-nav, .db-tabs-wrap, .db-footer, .btn-download, .btn-new, .db-btn-logout { display: none !important; }
          .db-page::before { display: none; }
          body { background: white !important; color: black !important; }
          .db-card, .rec-hero, .rec-services-card { border: 1px solid #e2e8f0 !important; background: white !important; }
          .db-content { padding-top: 0; }
          .db-score-row { padding-top: 0; }
          * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        }
      `}</style>

      <div className="db-page" ref={printRef}>

        {/* ── NAVBAR ── */}
        <nav className="db-nav">
          <div className="db-nav-left">
            <div className="db-logo">IT</div>
            <span className="db-brand">SmartIT Advisor</span>
          </div>
          <div className="db-nav-right">
            <div className="db-badge-user">
              <div className="db-avatar">{name?.[0]?.toUpperCase() || "U"}</div>
              {name}
            </div>
            <button className="db-btn-logout" onClick={() => { localStorage.clear(); navigate("/login"); }}>
              Sign Out
            </button>
          </div>
        </nav>

        {/* ── HERO ── */}
        <div className="db-hero">
          <div className="db-hero-left">
            <h1>Welcome back, <span>{name}</span> 👋</h1>
            <p>AI-generated IT consultation report · Generated for {data.business || "your business"} in Nepal</p>
            <div className="db-hero-meta">
              {data.business && <div className="db-chip"><span className="db-chip-dot" style={{ background: "#3B82F6" }} />{data.business}</div>}
              {data.goal && <div className="db-chip"><span className="db-chip-dot" style={{ background: "#8B5CF6" }} />{data.goal}</div>}
              {data.budget && <div className="db-chip"><span className="db-chip-dot" style={{ background: "#14B8A6" }} />{data.budget}</div>}
              <div className="db-chip">📍 Nepal Market</div>
            </div>
          </div>
        </div>

        {/* ── SCORE + KPIs ── */}
        <div className="db-score-row">
          <div className="db-score-main">
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", color: "#64748B", marginBottom: 4 }}>Readiness Score</div>
              <div className="db-score-num">{scoreAnimated}</div>
              <div style={{ fontSize: 11, color: "#64748B", marginBottom: 8 }}>out of 100</div>
            </div>
            <div className="db-score-bar">
              <div className="db-score-fill" style={{ width: `${scoreAnimated}%` }} />
            </div>
            <div className="db-score-label" style={{ color: scoreInfo.color }}>{scoreInfo.label}</div>
          </div>

          <div className="db-kpi-card">
            <div className="db-kpi-icon">📅</div>
            <div className="db-kpi-value">{budgetData?.weeks || 8} wks</div>
            <div className="db-kpi-key">Estimated Timeline</div>
          </div>
          <div className="db-kpi-card">
            <div className="db-kpi-icon">💰</div>
            <div className="db-kpi-value" style={{ fontSize: 16 }}>{budgetData?.nprRange || "Custom"}</div>
            <div className="db-kpi-key">Budget Range (NPR)</div>
          </div>
          <div className="db-kpi-card">
            <div className="db-kpi-icon">🔧</div>
            <div className="db-kpi-value">{data.features?.length || 0}</div>
            <div className="db-kpi-key">Features Selected</div>
          </div>
        </div>

        {/* ── TABS ── */}
        <div className="db-tabs-wrap">
          <div className="db-tabs">
            {tabs.map(t => (
              <button
                key={t.id}
                className={`db-tab ${activeTab === t.id ? "active" : ""}`}
                onClick={() => setActiveTab(t.id)}
              >
                {t.icon} {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* ── CONTENT ── */}
        <div className="db-content">

          {/* ══ OVERVIEW TAB ══ */}
          {activeTab === "overview" && (
            <>
              <div className="db-section">
                <div className="db-section-title">📋 Your Business Profile</div>
                <div className="three-col">
                  {[
                    { label: "Business Type", value: data.business || "—", icon: "🏢" },
                    { label: "Primary Goal", value: data.goal || "—", icon: "🎯" },
                    { label: "Budget Range", value: data.budget || "—", icon: "💰" },
                    { label: "Selected Features", value: data.features?.length ? data.features.join(", ") : "—", icon: "🔧" },
                    { label: "Scope", value: budgetData?.scope || "—", icon: "📐" },
                    { label: "Extra Context", value: data.extra || "Not provided", icon: "📝" },
                  ].map((item, i) => (
                    <div key={i} className="db-card" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                      <div style={{ fontSize: 20 }}>{item.icon}</div>
                      <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.8, color: "var(--muted)" }}>{item.label}</div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: "#CBD5E1", lineHeight: 1.5 }}>{item.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="db-section">
                <div className="db-section-title">💡 Quick AI Insights</div>
                <div className="two-col">
                  <div className="db-card">
                    <div style={{ fontSize: 14, fontWeight: 700, color: "white", marginBottom: 12 }}>🏆 Primary Recommendation</div>
                    <div style={{ fontSize: 20, marginBottom: 6 }}>→</div>
                    <div style={{ fontSize: 18, fontWeight: 800, color: "#60A5FA", marginBottom: 8 }}>{rec.primary}</div>
                    <div style={{ fontSize: 13, color: "#94A3B8", lineHeight: 1.7 }}>{rec.description}</div>
                    <button className="btn-download" style={{ marginTop: 16, padding: "9px 16px", fontSize: 12 }} onClick={() => setActiveTab("recommendation")}>
                      View Full Recommendation →
                    </button>
                  </div>
                  <div className="db-card">
                    <div style={{ fontSize: 14, fontWeight: 700, color: "white", marginBottom: 12 }}>📈 Expected Outcomes</div>
                    {rec.kpis.map((kpi, i) => (
                      <div key={i} className="rec-kpi-item">
                        <span>✓</span> {kpi}
                      </div>
                    ))}
                    {goalData && (
                      <div className="insight-box" style={{ marginTop: 12 }}>
                        {goalData.insight}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="db-section">
                <div className="db-section-title">⚠️ Nepal Market Context</div>
                <div className="db-card" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
                  {[
                    { stat: "48%", label: "of Nepali businesses lack a website", source: "Khadka, 2025", color: "#EF4444" },
                    { stat: "70%", label: "of digital transformation projects fail globally without planning", source: "Steil, 2025", color: "#F59E0B" },
                    { stat: "12M+", label: "smartphone users in Nepal, growing 18% YoY", source: "Digital Nepal Report", color: "#22C55E" },
                  ].map((s, i) => (
                    <div key={i} style={{ padding: "16px", background: "rgba(255,255,255,0.03)", borderRadius: 12, border: "1px solid rgba(255,255,255,0.06)" }}>
                      <div style={{ fontSize: 28, fontWeight: 800, color: s.color, marginBottom: 4 }}>{s.stat}</div>
                      <div style={{ fontSize: 13, color: "#CBD5E1", lineHeight: 1.5, marginBottom: 6 }}>{s.label}</div>
                      <div style={{ fontSize: 11, color: "var(--muted)", fontFamily: "var(--mono)" }}>Source: {s.source}</div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* ══ RECOMMENDATION TAB ══ */}
          {activeTab === "recommendation" && (
            <>
              {/* Hero Rec */}
              <div className="rec-hero">
                <div className="rec-tag">✦ AI Recommendation · {data.business || "General"}</div>
                <div className="rec-title">{rec.primary}</div>
                <div className="rec-desc">{rec.description}</div>
                <div className="rec-why-box">
                  <strong>Why this for Nepal?</strong> {rec.why}
                </div>
              </div>

              <div className="rec-grid">
                {/* Services */}
                <div className="rec-services-card">
                  <h4>Recommended Services</h4>
                  {rec.services.map((s, i) => (
                    <div key={i} className="rec-service-item">
                      <div className="rec-service-num">{i + 1}</div>
                      <span>{s}</span>
                    </div>
                  ))}
                </div>

                {/* KPIs + Addons */}
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <div className="rec-services-card">
                    <h4>Expected Outcomes</h4>
                    {rec.kpis.map((kpi, i) => (
                      <div key={i} className="rec-kpi-item">
                        <span>✓</span> {kpi}
                      </div>
                    ))}
                  </div>
                  {goalData && (
                    <div className="rec-services-card">
                      <h4>Goal-Aligned Add-ons</h4>
                      <div className="addon-grid">
                        {goalData.addons.map((a, i) => (
                          <div key={i} className="addon-item">{a}</div>
                        ))}
                      </div>
                      <div className="insight-box">{goalData.insight}</div>
                    </div>
                  )}
                </div>
              </div>

              {/* Budget recommendation */}
              {budgetData && (
                <>
                  <div className="db-section-title" style={{ marginBottom: 16 }}>💰 Budget & Scope Analysis</div>
                  <div className="budget-box">
                    <div>
                      <div className="budget-item-label">Scope</div>
                      <div className="budget-item-value">{budgetData.scope}</div>
                    </div>
                    <div>
                      <div className="budget-item-label">Nepal Estimate</div>
                      <div className="budget-item-value">{budgetData.nprRange}</div>
                    </div>
                    <div>
                      <div className="budget-item-label">Timeline</div>
                      <div className="budget-item-value">{budgetData.weeks} Weeks</div>
                    </div>
                  </div>
                  <div className="db-card" style={{ marginBottom: 20 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "#FCD34D", marginBottom: 8 }}>📋 Budget Recommendation</div>
                    <div style={{ fontSize: 14, color: "#CBD5E1", lineHeight: 1.7 }}>{budgetData.recommendation}</div>
                  </div>
                </>
              )}

              {/* Features breakdown */}
              {data.features?.length > 0 && (
                <>
                  <div className="db-section-title" style={{ marginBottom: 16 }}>🔧 Feature Breakdown</div>
                  <div className="db-card">
                    <div className="feat-row feat-row-header">
                      <span>Feature</span><span>Est. Cost (NPR)</span><span>Est. Time</span><span>Priority</span>
                    </div>
                    {data.features.map((f, i) => {
                      const info = ENGINE.features[f] || { cost: "Custom quote", time: "TBD", priority: "Medium" };
                      const priorColor = { "High": "#22C55E", "Essential": "#3B82F6", "Medium": "#F59E0B" }[info.priority] || "#94A3B8";
                      return (
                        <div key={i} className="feat-row" style={{ borderTop: i > 0 ? "1px solid rgba(255,255,255,0.04)" : "none" }}>
                          <span style={{ fontWeight: 600, color: "#CBD5E1" }}>{f}</span>
                          <span style={{ color: "#34D399", fontFamily: "var(--mono)", fontSize: 12 }}>{info.cost}</span>
                          <span style={{ color: "#94A3B8" }}>{info.time}</span>
                          <span className="priority-badge" style={{ background: `${priorColor}20`, color: priorColor, border: `1px solid ${priorColor}40` }}>{info.priority}</span>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
            </>
          )}

          {/* ══ TIMELINE TAB ══ */}
          {activeTab === "timeline" && (
            <>
              <div className="db-section">
                <div className="db-section-title">📅 Project Timeline — {weeks}-Week Plan</div>
                <div className="db-card">
                  <p style={{ fontSize: 13, color: "var(--muted)", marginBottom: 20 }}>
                    Based on your budget ({data.budget || "flexible"}) and selected features. Hover over phase bars to see details. Overlapping phases indicate parallel workstreams.
                  </p>
                  <div className="gantt-wrap">
                    <svg
                      width={LABEL_W + WEEK_COLS.length * COL_W + 40}
                      height={HDR_H + projectPlan.length * ROW_H + 20}
                      style={{ display: "block", fontFamily: "var(--font)" }}
                    >
                      {/* Header bg */}
                      <rect x={LABEL_W} y={0} width={WEEK_COLS.length * COL_W + 20} height={HDR_H} fill="#1e293b" rx={8} />
                      {/* Week labels */}
                      {WEEK_COLS.map((w, i) => (
                        <text key={w} x={LABEL_W + i * COL_W + COL_W / 2} y={HDR_H / 2 + 5} textAnchor="middle" fill="#60A5FA" fontSize={12} fontWeight={600}>W{w}</text>
                      ))}
                      {/* Vertical grid */}
                      {WEEK_COLS.map((_, i) => (
                        <line key={i} x1={LABEL_W + i * COL_W} y1={HDR_H} x2={LABEL_W + i * COL_W} y2={HDR_H + projectPlan.length * ROW_H} stroke="#1e293b" strokeWidth={1} />
                      ))}
                      {/* Phases */}
                      {projectPlan.map((p, i) => {
                        const rowY = HDR_H + i * ROW_H;
                        const barX = LABEL_W + (p.start - 1) * COL_W + 3;
                        const barW = (p.end - p.start + 1) * COL_W - 6;
                        const dur = p.end - p.start + 1;
                        const isHov = hoveredPhase === i;
                        return (
                          <g key={i}>
                            {i % 2 === 0 && <rect x={0} y={rowY} width={LABEL_W + WEEK_COLS.length * COL_W + 40} height={ROW_H} fill="rgba(255,255,255,0.015)" />}
                            <text x={LABEL_W - 10} y={rowY + ROW_H / 2 + 5} textAnchor="end" fill={isHov ? "#e2e8f0" : "#64748B"} fontSize={12} fontWeight={isHov ? 600 : 400}>
                              {p.icon} {p.phase}
                            </text>
                            {/* Track */}
                            <rect x={LABEL_W + 3} y={rowY + (ROW_H - BAR_H) / 2} width={WEEK_COLS.length * COL_W - 6} height={BAR_H} rx={4} fill="rgba(255,255,255,0.03)" />
                            {/* Bar */}
                            <rect x={barX} y={rowY + (ROW_H - BAR_H) / 2} width={barW} height={BAR_H} rx={6} fill={p.color} opacity={isHov ? 1 : 0.7}
                              style={{ cursor: "pointer", transition: "opacity 0.2s" }}
                              onMouseEnter={() => setHoveredPhase(i)} onMouseLeave={() => setHoveredPhase(null)} />
                            {barW > 45 && (
                              <text x={barX + barW / 2} y={rowY + ROW_H / 2 + 5} textAnchor="middle" fill="white" fontSize={11} fontWeight={700} style={{ pointerEvents: "none" }}>
                                {dur}W
                              </text>
                            )}
                            {isHov && (
                              <g>
                                <rect x={barX} y={rowY - 28} width={Math.max(barW, 180)} height={22} rx={5} fill="#1e293b" stroke={p.color} strokeWidth={1} />
                                <text x={barX + 8} y={rowY - 12} fill={p.color} fontSize={12} fontWeight={600}>
                                  {p.phase} · W{p.start}–W{p.end} · {dur} week{dur > 1 ? "s" : ""}
                                </text>
                              </g>
                            )}
                          </g>
                        );
                      })}
                      {/* Today marker */}
                      <line x1={LABEL_W + 1.5 * COL_W} y1={HDR_H} x2={LABEL_W + 1.5 * COL_W} y2={HDR_H + projectPlan.length * ROW_H} stroke="#F472B6" strokeWidth={1.5} strokeDasharray="5 3" />
                      <text x={LABEL_W + 1.5 * COL_W + 4} y={HDR_H + 14} fill="#F472B6" fontSize={11}>Today</text>
                    </svg>
                  </div>

                  <div className="gantt-legend">
                    {projectPlan.map((p, i) => (
                      <div key={i} className="gantt-legend-item" style={{ opacity: hoveredPhase === null || hoveredPhase === i ? 1 : 0.35 }}
                        onMouseEnter={() => setHoveredPhase(i)} onMouseLeave={() => setHoveredPhase(null)}>
                        <div className="gantt-legend-dot" style={{ background: p.color }} />
                        {p.phase}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="db-section">
                <div className="db-section-title">🗓️ Phase Milestones</div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
                  {projectPlan.slice(0, 4).map((p, i) => (
                    <div key={i} className="db-card" style={{ borderLeft: `3px solid ${p.color}` }}>
                      <div style={{ fontSize: 18, marginBottom: 6 }}>{p.icon}</div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "white", marginBottom: 4 }}>{p.phase}</div>
                      <div style={{ fontSize: 12, color: "var(--muted)" }}>Week {p.start}–{p.end}</div>
                      <div style={{ fontSize: 11, color: p.color, marginTop: 4, fontWeight: 600 }}>{p.end - p.start + 1} week{p.end - p.start + 1 > 1 ? "s" : ""}</div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* ══ TECH & COST TAB ══ */}
          {activeTab === "techcost" && (
            <>
              <div className="db-section">
                <div className="db-section-title">💻 Recommended Tech Stack</div>
                <div className="db-card">
                  <table className="db-table">
                    <thead>
                      <tr>
                        <th className="db-th">Layer</th>
                        <th className="db-th">Technology</th>
                        <th className="db-th">Purpose</th>
                      </tr>
                    </thead>
                    <tbody>
                      {techStack.map((t, i) => (
                        <tr key={i} className="db-tr" style={{ background: hoveredTech === i ? "rgba(59,130,246,0.08)" : "transparent" }}
                          onMouseEnter={() => setHoveredTech(i)} onMouseLeave={() => setHoveredTech(null)}>
                          <td className="db-td">
                            <span style={{ marginRight: 8 }}>{t.icon}</span>
                            <span style={{ color: t.color, fontWeight: 700, fontFamily: "var(--mono)", fontSize: 12 }}>{t.layer}</span>
                          </td>
                          <td className="db-td" style={{ color: "#CBD5E1", fontWeight: 600 }}>{t.tech}</td>
                          <td className="db-td" style={{ color: "var(--muted)" }}>{t.desc}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="db-section">
                <div className="db-section-title">💰 Cost Estimation (Nepal Market)</div>
                <div className="db-card">
                  <table className="db-table">
                    <thead>
                      <tr>
                        <th className="db-th">Component</th>
                        <th className="db-th">Estimated Cost (NPR)</th>
                        <th className="db-th">Budget Share</th>
                      </tr>
                    </thead>
                    <tbody>
                      {costItems.map((c, i) => (
                        <tr key={i} className="db-tr" style={{ background: hoveredCost === i ? "rgba(52,211,153,0.07)" : "transparent" }}
                          onMouseEnter={() => setHoveredCost(i)} onMouseLeave={() => setHoveredCost(null)}>
                          <td className="db-td" style={{ color: "#CBD5E1" }}>{c.item}</td>
                          <td className="db-td" style={{ color: "#34D399", fontWeight: 700, fontFamily: "var(--mono)", fontSize: 12 }}>{c.range}</td>
                          <td className="db-td">
                            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                              <div className="mini-bar-track">
                                <div className="mini-bar-fill" style={{ width: `${c.pct}%`, background: hoveredCost === i ? "#34D399" : "#0D9488" }} />
                              </div>
                              <span style={{ fontSize: 11, color: "var(--muted)", fontFamily: "var(--mono)" }}>{c.pct}%</span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 16, paddingTop: 14, borderTop: "1px solid var(--border)" }}>
                    <div>
                      <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 3 }}>TOTAL ESTIMATED RANGE</div>
                      <div style={{ fontSize: 18, fontWeight: 800, color: "#34D399" }}>{budgetData?.nprRange || "NPR 2,00,000 – 5,00,000"}</div>
                    </div>
                    <div style={{ fontSize: 12, color: "var(--muted)", textAlign: "right", maxWidth: 240, lineHeight: 1.6 }}>
                      Estimates are based on current Nepal IT market rates (2025). Final quote may vary based on detailed requirements.
                    </div>
                  </div>
                </div>
              </div>

              {/* Nepal market note */}
              <div className="db-card" style={{ background: "rgba(59,130,246,0.06)", borderColor: "rgba(59,130,246,0.2)" }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#60A5FA", marginBottom: 10 }}>🇳🇵 Nepal IT Market Note</div>
                <div style={{ fontSize: 13, color: "#94A3B8", lineHeight: 1.7 }}>
                  These estimates reflect current market rates for IT services in Nepal (Kathmandu valley). Provincial delivery may reduce costs by 10–20%.
                  Payment integrations specifically include Nepal-native gateways (eSewa, Khalti, ConnectIPS) as recommended for local market adoption.
                  All costs are in Nepalese Rupees (NPR) and are based on Timalsina et al. (2025) SME digital transformation cost benchmarks.
                </div>
              </div>
            </>
          )}
        </div>

        {/* ── FOOTER ── */}
        <div className="db-footer">
          <div className="db-footer-note">
            <strong>SmartIT Advisor</strong> — AI-assisted IT consultation for Nepal's digital market.<br />
            Report generated for <strong>{name}</strong> · Business: <strong>{data.business || "N/A"}</strong> · {new Date().toLocaleDateString("en-NP", { year: "numeric", month: "long", day: "numeric" })}<br />
            <span style={{ fontSize: 11 }}>References: Shah et al. (2025), Khadka (2025), Steil (2025), Timalsina et al. (2025), The HRM Nepal (2023)</span>
          </div>
          <div className="db-footer-actions">
            <button className="btn-new" onClick={() => navigate("/questionnaire")}>
              ↺ New Assessment
            </button>
            <button className="btn-download" onClick={handleDownload} disabled={downloading}>
              {downloading ? "⏳ Preparing..." : "⬇ Download Report (PDF)"}
            </button>
          </div>
        </div>

      </div>
    </>
  );
}