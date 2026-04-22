import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function Questionnaire() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState("forward");
  const [typedText, setTypedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const typeTimerRef = useRef(null);
  const contentRef = useRef(null);

  const [data, setData] = useState({
    business: "",
    goal: "",
    budget: "",
    features: [],
    extra: "",
  });

  const questions = [
    {
      title: "Tell us about your business",
      subtitle: "Select the category that best describes what you do",
      key: "business",
      multi: false,
      options: [
        { label: "E-commerce", icon: "🛒", desc: "Online store or marketplace" },
        { label: "Healthcare", icon: "🏥", desc: "Medical or wellness services" },
        { label: "Education", icon: "🎓", desc: "Schools, courses, or training" },
        { label: "Restaurant", icon: "🍽️", desc: "Food & hospitality business" },
        { label: "Startup", icon: "🚀", desc: "Early-stage or growing venture" },
        { label: "Corporate", icon: "💼", desc: "Enterprise or B2B operations" },
        { label: "Salon", icon: "✂️", desc: "Beauty or personal care" },
        { label: "Other", icon: "✦", desc: "Something unique to you" },
      ],
    },
    {
      title: "What is your main goal?",
      subtitle: "What outcome matters most to your business right now?",
      key: "goal",
      multi: false,
      options: [
        { label: "Increase Sales", icon: "📈", desc: "Drive more revenue" },
        { label: "Automation", icon: "🤖", desc: "Reduce manual work" },
        { label: "Brand Growth", icon: "⭐", desc: "Build brand awareness" },
        { label: "Online Presence", icon: "🌐", desc: "Stronger digital footprint" },
        { label: "Customer Engagement", icon: "💬", desc: "Better client relationships" },
        { label: "Mobile App", icon: "📱", desc: "Native app experience" },
      ],
    },
    {
      title: "What is your budget range?",
      subtitle: "This helps us tailor recommendations to what's realistic for you",
      key: "budget",
      multi: false,
      options: [
        { label: "Under $5k", icon: "💰", desc: "Lean & essential only" },
        { label: "$5k – $15k", icon: "💰", desc: "Solid starter package" },
        { label: "$15k – $50k", icon: "💰", desc: "Full-featured build" },
        { label: "Flexible", icon: "♻️", desc: "Open to best fit" },
      ],
    },
    {
      title: "Which features do you need?",
      subtitle: "Select all that apply — you can pick multiple",
      key: "features",
      multi: true,
      options: [
        { label: "Website", icon: "🌐", desc: "Professional web presence" },
        { label: "Mobile App", icon: "📱", desc: "iOS & Android app" },
        { label: "AI Chatbot", icon: "🤖", desc: "24/7 automated support" },
        { label: "Payments", icon: "💳", desc: "Secure payment gateway" },
        { label: "Dashboard", icon: "📊", desc: "Analytics & reporting" },
        { label: "SEO", icon: "🔍", desc: "Search visibility boost" },
        { label: "Cloud Hosting", icon: "☁️", desc: "Scalable infrastructure" },
      ],
    },
  ];

  const aiInsights = {
    "E-commerce": "E-commerce businesses typically see 3× ROI with AI chatbots and integrated payment systems.",
    "Healthcare": "Healthcare clients often prioritize secure cloud hosting and HIPAA-compliant dashboards.",
    "Education": "EdTech platforms perform best with mobile apps paired with a strong SEO strategy.",
    "Restaurant": "Restaurants see strong returns from mobile ordering and automated customer engagement.",
    "Startup": "Startups benefit most from a lean MVP: website + dashboard + one high-impact feature.",
    "Corporate": "Corporate clients typically need robust dashboards and deep automation workflows.",
    "Salon": "Salons thrive with booking apps, mobile presence, and loyalty engagement tools.",
    "Other": "Complete all questions and we'll build a fully personalized recommendation for you.",
    "Increase Sales": "Sales goals align best with AI chatbot, payments, and an SEO-optimized website.",
    "Automation": "Automation pairs well with AI chatbot, cloud hosting, and a central dashboard.",
    "Brand Growth": "Brand growth needs a polished website, consistent SEO, and a strong mobile presence.",
    "Online Presence": "Online presence is maximized through website, SEO, and mobile app combined.",
    "Customer Engagement": "Engagement tools like chatbots and dashboards drive measurable retention.",
    "Mobile App": "A mobile-first approach benefits from cloud hosting and payment integration.",
  };

  const current = questions[step];

  // Typing effect
  useEffect(() => {
    clearTimeout(typeTimerRef.current);
    setIsTyping(true);
    setTypedText("");
    let i = 0;
    const text = current.title;
    const tick = () => {
      i++;
      setTypedText(text.slice(0, i));
      if (i < text.length) typeTimerRef.current = setTimeout(tick, 30);
      else setIsTyping(false);
    };
    typeTimerRef.current = setTimeout(tick, 60);
    return () => clearTimeout(typeTimerRef.current);
  }, [step]);

  const isSelected = (item) => {
    if (current.multi) return data.features.includes(item.label);
    return data[current.key] === item.label;
  };

  const toggleOption = (item) => {
    if (current.multi) {
      setData((prev) => ({
        ...prev,
        features: prev.features.includes(item.label)
          ? prev.features.filter((f) => f !== item.label)
          : [...prev.features, item.label],
      }));
    } else {
      setData((prev) => ({
        ...prev,
        [current.key]: prev[current.key] === item.label ? "" : item.label,
      }));
    }
  };

  const goTo = (nextStep, dir) => {
    setDirection(dir);
    setAnimating(true);
    setTimeout(() => {
      setStep(nextStep);
      setAnimating(false);
    }, 200);
  };

  const nextStep = () => {
    if (step < questions.length - 1) goTo(step + 1, "forward");
  };

  const prevStep = () => {
    if (step > 0) goTo(step - 1, "backward");
  };

  // In your Questionnaire.jsx, replace handleSubmit with this:

const handleSubmit = () => {
  localStorage.setItem("questionnaireData", JSON.stringify(data));

  // ── Save to admin submissions log ──────────────────────────
  const userName  = localStorage.getItem("userName") || "Unknown";
  const userEmail = localStorage.getItem("userEmail") || "";
  const userData  = JSON.parse(localStorage.getItem("registeredUser") || "{}");

  const PREVIEW_MAP = {
    "E-commerce":  { recommendation: "E-Commerce Web Platform",               costMin: 700000,  costMax: 2100000, weeks: 10 },
    "Healthcare":  { recommendation: "Healthcare Digital Platform",            costMin: 700000,  costMax: 2100000, weeks: 10 },
    "Education":   { recommendation: "EdTech Learning Management System",      costMin: 700000,  costMax: 2100000, weeks: 10 },
    "Restaurant":  { recommendation: "Restaurant Digital Ordering System",     costMin: 550000,  costMax: 700000,  weeks: 6  },
    "Startup":     { recommendation: "MVP Digital Product Development",        costMin: 2100000, costMax: 7000000, weeks: 16 },
    "Corporate":   { recommendation: "Enterprise Digital Transformation Suite",costMin: 2100000, costMax: 7000000, weeks: 16 },
    "Salon":       { recommendation: "Salon Management & Booking Platform",    costMin: 550000,  costMax: 700000,  weeks: 6  },
    "Other":       { recommendation: "Custom Digital Solution",                costMin: 550000,  costMax: 2100000, weeks: 8  },
  };

  const scoreCalc = (d) => {
    let s = 0;
    if (d.business && d.business !== "Other") s += 20; else s += 10;
    if (d.goal)    s += 20;
    const bs = { "Under $5k": 10, "$5k – $15k": 15, "$15k – $50k": 25, "Flexible": 20 };
    s += bs[d.budget] || 0;
    s += Math.min((d.features?.length || 0) * 5, 25);
    if (d.extra?.length > 10) s += 10;
    return Math.min(s, 95);
  };

  const meta = PREVIEW_MAP[data.business] || PREVIEW_MAP["Other"];
  const newSubmission = {
    id: `u_${Date.now()}`,
    name:    userData.name  || userName,
    email:   userData.email || userEmail,
    phone:   userData.phone || "",
    company: userData.company || "",
    business:       data.business,
    goal:           data.goal,
    budget:         data.budget,
    features:       data.features,
    extra:          data.extra,
    score:          scoreCalc(data),
    recommendation: meta.recommendation,
    costMin:        meta.costMin,
    costMax:        meta.costMax,
    weeks:          meta.weeks,
    submittedAt:    new Date().toISOString(),
    status:         "new",
  };

  const existing = JSON.parse(localStorage.getItem("allSubmissions") || "[]");
  localStorage.setItem("allSubmissions", JSON.stringify([...existing, newSubmission]));
  // ── End admin save ──────────────────────────────────────────

  navigate("/dashboard");
};

  const getAiNote = () => {
    return (
      aiInsights[data.business] ||
      aiInsights[data.goal] ||
      "Answer the questions above and your personalized AI recommendation will appear here."
    );
  };

  const progressPct = (step / (questions.length - 1)) * 100;

  return (
    <div style={s.page}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; }

        .q-option-card {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 12px;
          padding: 14px 12px;
          cursor: pointer;
          transition: all 0.2s ease;
          position: relative;
          overflow: hidden;
        }
        .q-option-card:hover {
          background: rgba(59,130,246,0.1);
          border-color: rgba(59, 131, 246, 0.3);
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(59, 131, 246, 0.13);
        }
        .q-option-card.selected {
          background: rgba(59, 131, 246, 0.22);
          border-color: #1064eb;
          box-shadow: 0 0 0 1px rgba(59, 131, 246, 0.46), 0 8px 24px rgba(59,130,246,0.15);
        }
        .q-option-card.selected .opt-icon-box {
          background: #1064ec;
          box-shadow: 0 4px 12px rgba(59, 131, 246, 0.2);
        }
        .q-option-card.selected .opt-label {
          color: #fff;
        }
        .q-option-card.selected .opt-desc {
          color: rgba(255, 255, 255, 0.84);
        }
        .q-option-card .check-badge {
          position: absolute; top: 8px; right: 8px;
          width: 16px; height: 16px;
          border-radius: 50%;
          background: #1971fd;
          display: none;
          align-items: center; justify-content: center;
        }
        .q-option-card.selected .check-badge { display: flex; }
        .check-badge::after {
          content: '';
          width: 7px; height: 4px;
          border-left: 1.5px solid #fff;
          border-bottom: 1.5px solid #fff;
          transform: rotate(-45deg) translateY(-1px);
          display: block;
        }

        .q-content-wrap {
          transition: opacity 0.2s ease, transform 0.2s ease;
        }
        .q-content-wrap.exit-forward {
          opacity: 0;
          transform: translateX(-16px);
        }
        .q-content-wrap.exit-backward {
          opacity: 0;
          transform: translateX(16px);
        }
        .q-content-wrap.enter {
          animation: slideEnter 0.28s ease forwards;
        }
        @keyframes slideEnter {
          from { opacity: 0; transform: translateX(16px); }
          to { opacity: 1; transform: translateX(0); }
        }

        .q-btn-next {
          background: #1764e1;
          color: white;
          border: none;
          border-radius: 10px;
          padding: 11px 24px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          display: flex; align-items: center; gap: 6px;
          font-family: 'Inter', sans-serif;
        }
        .q-btn-next:hover { background: #1552d4; transform: translateY(-1px); box-shadow: 0 8px 20px rgba(59,130,246,0.3); }
        .q-btn-next.submit-btn {
          background: linear-gradient(135deg, #3B82F6 0%, #6366F1 100%);
        }
        .q-btn-next.submit-btn:hover { opacity: 0.92; transform: translateY(-1px); }

        .q-btn-back {
          background: rgba(255, 255, 255, 0);
          border: 1px solid rgb(255, 255, 255);
          border-radius: 10px;
          color: rgba(255, 255, 255, 0.99);
          padding: 11px 20px;
          font-size: 15px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
          font-family: 'Inter', sans-serif;
        }
        .q-btn-back:hover:not(:disabled) { background: rgba(255, 255, 255, 0.92); color: #fff; }
        .q-btn-back:disabled { opacity: 0.3; cursor: default; }

        .q-btn-skip {
          background: none; border: none;
          color: rgba(255, 255, 255, 0.82);
          font-size: 15px; cursor: pointer;
          transition: color 0.2s;
          padding: 4px 8px;
          font-family: 'Inter', sans-serif;
        }
        .q-btn-skip:hover { color: rgb(255, 255, 255); }

        .q-extra {
          width: 100%;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255, 255, 255, 0.34);
          border-radius: 10px;
          color: rgb(255, 255, 255);
          font-family: 'Inter', sans-serif;
          font-size: 15px;
          padding: 12px 14px;
          resize: none;
          outline: none;
          height: 72px;
          transition: border-color 0.2s;
        }
        .q-extra::placeholder { color: rgba(255, 255, 255, 0.75); }
        .q-extra:focus { border-color: rgba(44, 117, 233, 0.4); background: rgba(59,130,246,0.04); }

        .sidebar-item {
          margin-bottom: 10px;
          padding: 10px 12px;
          background: rgba(255,255,255,0.03);
          border-radius: 10px;
          border: 1px solid rgba(255,255,255,0.05);
          transition: border-color 0.3s;
        }
        .sidebar-item.filled {
          border-color: rgba(59,130,246,0.2);
          background: rgba(59,130,246,0.04);
        }

        .step-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: rgba(255,255,255,0.1);
          transition: all 0.3s;
          cursor: pointer;
        }
        .step-dot.active {
          background: #3B82F6;
          width: 24px; border-radius: 4px;
          box-shadow: 0 0 8px rgba(59,130,246,0.5);
        }
        .step-dot.done { background: rgba(59,130,246,0.4); }

        .orb {
          position: absolute; border-radius: 50%;
          filter: blur(80px); pointer-events: none;
        }

        @keyframes pulse-logo {
          0%,100% { box-shadow: 0 0 0 0 rgba(59, 131, 246, 0.34); }
          50% { box-shadow: 0 0 0 6px rgba(59, 131, 246, 0); }
        }
      `}</style>

      {/* Ambient orbs */}
      <div style={s.orbLayer}>
        <div className="orb" style={{ width: 400, height: 400, background: "#1d4ed8", opacity: 0.12, top: -100, left: -100 }} />
        <div className="orb" style={{ width: 350, height: 350, background: "#4f46e5", opacity: 0.1, bottom: -80, right: -60 }} />
        <div className="orb" style={{ width: 250, height: 250, background: "#0ea5e9", opacity: 0.07, top: "40%", left: "45%" }} />
      </div>

      {/* ── NAVBAR ── */}
      <nav style={s.navbar}>
        <div style={s.navLeft}>
          <div style={s.logoBox}>
            <span style={s.logoText}>IT</span>
          </div>
          <span style={s.brand}>SmartIT Advisor</span>
        </div>

        {/* Step dots */}
        <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
          {questions.map((_, i) => (
            <div
              key={i}
              className={`step-dot ${i === step ? "active" : i < step ? "done" : ""}`}
              title={questions[i].key}
            />
          ))}
        </div>

        <button style={s.homeBtn} onClick={() => navigate("/")}>
          ← Home
        </button>
      </nav>

      {/* ── PROGRESS BAR ── */}
      <div style={s.progressOuter}>
        <div style={s.progressInner}>
          <div style={{ ...s.progressFill, width: `${progressPct}%` }}>
            <div style={s.progressGlow} />
          </div>
        </div>
        <span style={s.progressLabel}>Step {step + 1} of {questions.length}</span>
      </div>

      {/* ── MAIN LAYOUT ── */}
      <div style={s.layout}>

        {/* ── LEFT: QUESTION AREA ── */}
        <div style={s.mainCol}>
          <div
            ref={contentRef}
            className={`q-content-wrap ${animating ? (direction === "forward" ? "exit-forward" : "exit-backward") : "enter"}`}
          >
            {/* Step label */}
            <div style={s.stepEyebrow}>
              <span style={s.stepTag}>
                {current.multi ? "Multi-select" : "Single choice"} · Question {step + 1}
              </span>
            </div>

            {/* Title with typing effect */}
            <h2 style={s.questionTitle}>
              {typedText}
              {isTyping && <span style={s.cursor} />}
            </h2>
            <p style={s.questionSub}>{current.subtitle}</p>

            {/* Options grid */}
            <div style={{
              ...s.optionsGrid,
              gridTemplateColumns: current.options.length <= 4
                ? "repeat(2, 1fr)"
                : "repeat(auto-fill, minmax(150px, 1fr))"
            }}>
              {current.options.map((item) => (
                <div
                  key={item.label}
                  className={`q-option-card ${isSelected(item) ? "selected" : ""}`}
                  onClick={() => toggleOption(item)}
                >
                  <div className="check-badge" />
                  <div
                    className="opt-icon-box"
                    style={{
                      width: 38, height: 38,
                      borderRadius: 9,
                      background: "rgba(255, 255, 255, 0.13)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 22,
                      marginBottom: 9,
                      transition: "all 0.2s",
                    }}
                  >
                    {item.icon}
                  </div>
                  <div
                    className="opt-label"
                    style={{ fontSize: 17, fontWeight: 600, color: "rgb(255, 255, 255)", marginBottom: 3 }}
                  >
                    {item.label}
                  </div>
                  <div
                    className="opt-desc"
                    style={{ fontSize: 13, color: "rgba(255, 255, 255, 0.62)", lineHeight: 1.4 }}
                  >
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>

            {/* Extra notes */}
            <textarea
              id="q-extra"
              className="q-extra"
              placeholder="Add any extra context or details... (optional)"
              defaultValue={data.extra}
              onChange={(e) => setData((p) => ({ ...p, extra: e.target.value }))}
            />

            {/* Actions */}
            <div style={s.actions}>
              <button className="q-btn-back" onClick={prevStep} disabled={step === 0}>
                ← Back
              </button>

              {step < questions.length - 1 ? (
                <button className="q-btn-next" onClick={nextStep}>
                  Continue →
                </button>
              ) : (
                <button className="q-btn-next submit-btn" onClick={handleSubmit}>
                  ✦ Get My Recommendations
                </button>
              )}

              {step < questions.length - 1 && (
                <button className="q-btn-skip" onClick={nextStep}>
                  Skip
                </button>
              )}
            </div>
          </div>
        </div>

        {/* ── RIGHT: SIDEBAR ── */}
        <div style={s.sidebar}>
          <div style={s.sidebarHeader}>
            <div style={s.sidebarDot} />
            <span style={s.sidebarTitle}>Your Profile</span>
          </div>

          {[
            { key: "business", label: "Business" },
            { key: "goal", label: "Goal" },
            { key: "budget", label: "Budget" },
            { key: "features", label: "Features" },
          ].map(({ key, label }) => {
            const val =
              key === "features"
                ? data.features.length > 0 ? data.features.join(", ") : ""
                : data[key];
            return (
              <div key={key} className={`sidebar-item ${val ? "filled" : ""}`}>
                <div style={s.sidebarKey}>{label}</div>
                <div style={{ ...s.sidebarVal, color: val ? "#73a7e3" : "rgba(255,255,255,0.25)" }}>
                  {val || "—"}
                </div>
              </div>
            );
          })}

          {/* AI Insight */}
          <div style={s.aiBox}>
            <div style={s.aiBoxHeader}>
              <span style={s.aiDot}>✦</span>
              <span style={s.aiBoxTitle}>AI Insight</span>
            </div>
            <p style={s.aiBoxText}>{getAiNote()}</p>
          </div>

          {/* Mini progress */}
          <div style={s.miniProgress}>
            <div style={s.miniProgressLabel}>
              <span style={{ color: "rgba(255, 255, 255, 0.83)", fontSize: 14 }}>Completion</span>
              <span style={{ color: "#d2e3f7", fontSize: 14, fontWeight: 600 }}>
                {Math.round(progressPct)}%
              </span>
            </div>
            <div style={s.miniTrack}>
              <div style={{ ...s.miniFill, width: `${progressPct}%` }} />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

const s = {
  page: {
    minHeight: "100vh",
    background: "#071b36",
    fontFamily: "'Inter', 'Segoe UI', Arial, sans-serif",
    color: "#FFFFFF", // ✅ lighter white
    position: "relative",
    overflowX: "hidden",
  },

  orbLayer: {
    position: "fixed",
    inset: 0,
    pointerEvents: "none",
    zIndex: 0,
    overflow: "hidden",
  },

  // NAVBAR
  navbar: {
    position: "relative", zIndex: 15,
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "16px 36px", // 🔼 slightly bigger
    background: "rgba(10,22,40,0.85)",
    backdropFilter: "blur(12px)",
    borderBottom: "1px solid rgba(255, 255, 255, 0.81)",
  },
  navLeft: { display: "flex", alignItems: "center", gap: "10px" },
  logoBox: {
    width: "36px", height: "36px", borderRadius: "10px", // 🔼 bigger
    background: "#1162e4",
    display: "flex", alignItems: "center", justifyContent: "center",
    animation: "pulse-logo 3s infinite",
  },
  logoText: { color: "#FFFFFF", fontWeight: "700", fontSize: "13px" }, // ✅ white
  brand: { fontWeight: "600", fontSize: "17px", color: "#FFFFFF" }, // ✅ white

  homeBtn: {
    background: "rgba(255, 255, 255, 0.04)",
    border: "1px solid rgba(255, 255, 255, 0.5)",
    color: "#FFFFFF", // ✅ white
    padding: "9px 18px", // 🔼 bigger
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "14px", // 🔼 bigger
    transition: "all 0.2s",
    fontFamily: "'Inter', sans-serif",
  },

  // PROGRESS
  progressOuter: {
    position: "relative", zIndex: 10,
    padding: "0 36px",
    display: "flex", alignItems: "center", gap: "16px",
    marginTop: "1px",
    background: "rgba(12, 30, 57, 0.64)",
    paddingTop: "14px", paddingBottom: "14px",
    borderBottom: "1px solid rgba(255,255,255,0.04)",
  },
  progressInner: {
    flex: 1, height: "4px",
    background: "rgba(255, 255, 255, 0.38)",
    borderRadius: "4px", overflow: "hidden",
    position: "relative",
  },
  progressFill: {
    height: "100%",
    background: "linear-gradient(90deg, #1662dc, #5b5ddf)",
    borderRadius: "4px",
    transition: "width 0.5s cubic-bezier(0.4,0,0.2,1)",
    position: "relative",
  },
  progressGlow: {
    position: "absolute", right: 0, top: "50%",
    transform: "translateY(-50%)",
    width: "9px", height: "9px",
    borderRadius: "50%",
    background: "#6366F1",
    boxShadow: "0 0 10px #2d2e68",
  },
  progressLabel: {
    fontSize: "14px",
    color: "#FFFFFF", // ✅ white
    whiteSpace: "nowrap",
    fontWeight: "500",
  },

  // LAYOUT
  layout: {
    position: "relative", zIndex: 10,
    display: "flex", gap: "26px",
    maxWidth: "1120px",
    margin: "0 auto",
    padding: "36px 26px",
    alignItems: "flex-start",
  },

  // MAIN COLUMN
  mainCol: { flex: 1, minWidth: 0 },

  stepEyebrow: { marginBottom: "10px" },
  stepTag: {
    fontSize: "13px",
    fontWeight: "600",
    color: "#FFFFFF", // ✅ white
    letterSpacing: "0.8px",
    textTransform: "uppercase",
    background: "rgba(203, 216, 237, 0.1)",
    border: "1px solid rgba(59,130,246,0.2)",
    padding: "6px 12px",
    borderRadius: "20px",
  },

  questionTitle: {
    fontSize: "clamp(24px, 4vw, 32px)", // 🔼 bigger
    fontWeight: "700",
    color: "#FFFFFF", // ✅ white
    margin: "16px 0 8px",
    letterSpacing: "-0.2px",
    lineHeight: "1.3",
    minHeight: "40px",
  },

  cursor: {
    display: "inline-block",
    width: "3px", height: "1em",
    background: "#5190f6",
    marginLeft: "3px",
    verticalAlign: "text-bottom",
    animation: "none",
    opacity: 1,
  },

  questionSub: {
    fontSize: "17px", // 🔼 bigger
    color: "#FFFFFF", // ✅ white
    marginBottom: "26px",
    lineHeight: "1.8",
  },

  optionsGrid: {
    display: "grid",
    gap: "12px",
    marginBottom: "20px",
  },

  actions: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    marginTop: "6px",
  },

  // SIDEBAR
  sidebar: {
    width: "280px", // 🔼 bigger
    flexShrink: 0,
    position: "sticky",
    top: "20px",
  },

  sidebarHeader: {
    display: "flex", alignItems: "center", gap: "9px",
    marginBottom: "16px",
  },

  sidebarDot: {
    width: "10px", height: "10px",
    borderRadius: "70%", background: "#dbe1eb",
    boxShadow: "0 0 6px #2b72e3",
  },

  sidebarTitle: {
    fontSize: "20px",
    fontWeight: "600",
    color: "#FFFFFF", // ✅ white
    letterSpacing: "1.5px",
    textTransform: "uppercase",
  },

  sidebarKey: {
    fontSize: "16px",
    fontWeight: "600",
    color: "#FFFFFF", // ✅ white
    letterSpacing: "0.8px",
    textTransform: "uppercase",
    marginBottom: "6px",
  },

  sidebarVal: {
    fontSize: "18px", // 🔼 bigger
    fontWeight: "550",
    lineHeight: "1.7",
    wordBreak: "break-word",
    color: "#FFFFFF", // ✅ white
  },

  // AI Box
  aiBox: {
    marginTop: "19px",
    padding: "24px",
    background: "rgba(59,130,246,0.06)",
    border: "1px solid rgba(59,130,246,0.18)",
    borderRadius: "14px",
  },

  aiBoxHeader: {
    display: "flex", alignItems: "center", gap: "6px",
    marginBottom: "10px",
  },

  aiDot: {
    fontSize: "18px",
    color: "#60A5FA",
  },

  aiBoxTitle: {
    fontSize: "18px",
    fontWeight: "700",
    color: "#FFFFFF", // ✅ white
    letterSpacing: "1px",
    textTransform: "uppercase",
  },

  aiBoxText: {
    fontSize: "14px", // 🔼 bigger
    color: "#FFFFFF", // ✅ white
    lineHeight: "1.7",
    margin: 0,
  },

  // Mini progress
  miniProgress: {
    marginTop: "18px",
  },

  miniProgressLabel: {
    display: "flex", justifyContent: "space-between",
    marginBottom: "8px",
  },

  miniTrack: {
    height: "4px",
    background: "rgba(255,255,255,0.06)",
    borderRadius: "6px",
    overflow: "hidden",
  },

  miniFill: {
    height: "100%",
    background: "linear-gradient(90deg, #3B82F6, #6366F1)",
    borderRadius: "4px",
    transition: "width 0.5s ease",
  },
  
};