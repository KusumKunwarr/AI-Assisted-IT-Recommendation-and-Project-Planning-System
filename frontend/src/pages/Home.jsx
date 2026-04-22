import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Home() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div style={styles.page}>

      {/* NAVBAR */}
      <nav style={{ ...styles.navbar, ...(scrolled ? styles.navbarScrolled : {}) }}>
        <div style={styles.navInner}>
          <div style={styles.navLeft}>
            <div style={styles.logoBox}>
              <span style={styles.logoText}>IT</span>
            </div>
            <span style={styles.brand}>SmartIT Advisor</span>
          </div>

          {/* Desktop Nav Links */}
          <div style={styles.navLinks}>
            <a href="#features" style={styles.navLink}>Features</a>
            <a href="#how-it-works" style={styles.navLink}>How it works</a>
            <a href="#about" style={styles.navLink}>About</a>
          </div>

          <div style={styles.navRight}>
            <button style={styles.btnOutline} onClick={() => navigate("/login")}>Sign In</button>
            <button style={styles.btnPrimary} onClick={() => navigate("/login")}>Get Started</button>
          </div>

          {/* Mobile Hamburger */}
          <button style={styles.hamburger} onClick={() => setMenuOpen(!menuOpen)}>
            <span style={styles.bar} />
            <span style={styles.bar} />
            <span style={styles.bar} />
          </button>
        </div>

        {/* Mobile Dropdown */}
        {menuOpen && (
          <div style={styles.mobileMenu}>
            <a href="#features" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Features</a>
            <a href="#how-it-works" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>How it works</a>
            <a href="#about" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>About</a>
            <button style={{ ...styles.btnPrimary, width: "100%", marginTop: "8px" }} onClick={() => navigate("/login")}>Get Started</button>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section style={styles.hero}>
        {/* Badge */}
        <div style={styles.badge}>
          <span style={styles.badgeDot} />
          AI-Powered Recommendations
        </div>

        <h1 style={styles.heroTitle}>
          Find the Right IT Services<br />
          <span style={styles.heroHighlight}>for Your Business</span>
        </h1>

        <p style={styles.heroSubtitle}>
          Answer a few questions. Get smart, tailored IT service recommendations
          powered by an intelligent rule-based AI system — in under 3 minutes.
        </p>

        <div style={styles.heroCtas}>
          <button style={styles.ctaPrimary} onClick={() => navigate("/login")}>
            Start Free Assessment →
          </button>
          <button style={styles.ctaSecondary} onClick={() => navigate("/login")}>
            Watch Demo
          </button>
        </div>

        {/* Stats Row */}
        <div style={styles.statsRow}>
          {[
            { value: "500+", label: "Businesses Helped" },
            { value: "95%", label: "Satisfaction Rate" },
            { value: "3 Min", label: "Avg. Assessment" },
          ].map((s) => (
            <div key={s.label} style={styles.statCard}>
              <span style={styles.statValue}>{s.value}</span>
              <span style={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" style={styles.section}>
        <p style={styles.sectionEyebrow}>HOW IT WORKS</p>
        <h2 style={styles.sectionTitle}>Three steps to the right IT solution</h2>
        <div style={styles.stepsGrid}>
          {[
            { num: "1", color: "#3B82F6", title: "Answer Questions", desc: "Tell us your business size, needs, and budget." },
            { num: "2", color: "#8B5CF6", title: "AI Analyzes", desc: "Our smart engine matches your profile to the best services." },
            { num: "3", color: "#22C55E", title: "Get Recommendations", desc: "Receive tailored IT solutions you can act on immediately." },
          ].map((step) => (
            <div key={step.num} style={styles.stepCard}>
              <div style={{ ...styles.stepNum, background: step.color }}>{step.num}</div>
              <h3 style={styles.stepTitle}>{step.title}</h3>
              <p style={styles.stepDesc}>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" style={styles.section}>
        <p style={styles.sectionEyebrow}>FEATURES</p>
        <h2 style={styles.sectionTitle}>Everything you need to decide smarter</h2>
        <div style={styles.featuresGrid}>
          {[
            { icon: "🧠", title: "Intelligent Matching", desc: "Rule-based AI that understands your unique business context." },
            { icon: "⚡", title: "Instant Results", desc: "No waiting — recommendations are generated in real time." },
            { icon: "📊", title: "Visual Dashboard", desc: "See your results in a clear, actionable dashboard." },
            { icon: "🔒", title: "Secure & Private", desc: "Your data stays yours. We never sell or share your responses." },
            { icon: "🎯", title: "Tailored to You", desc: "Every recommendation is specific to your answers, not generic." },
            { icon: "💬", title: "Expert-Backed", desc: "Built on real IT consulting frameworks and best practices." },
          ].map((f) => (
            <div key={f.title} style={styles.featureCard}>
              <span style={styles.featureIcon}>{f.icon}</span>
              <h3 style={styles.featureTitle}>{f.title}</h3>
              <p style={styles.featureDesc}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={styles.ctaBanner}>
        <h2 style={styles.ctaBannerTitle}>Ready to find your perfect IT setup?</h2>
        <p style={styles.ctaBannerSub}>Join hundreds of businesses already using SmartIT Advisor.</p>
        <button style={styles.ctaPrimary} onClick={() => navigate("/login")}>
          Start Your Free Assessment →
        </button>
      </section>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <span style={styles.footerText}>© 2025 SmartIT Advisor. Built with ❤️ for growing businesses.</span>
      </footer>

    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#040f2b",
    fontFamily: "'Inter', 'Segoe UI', Arial, sans-serif",
    color: "#F8FAFC",
    overflowX: "hidden",
  },

  /* NAVBAR */
  navbar: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    transition: "background 0.3s, box-shadow 0.3s",
    background: "transparent",
  },
  navbarScrolled: {
    background: "rgba(15,23,42,0.92)",
    backdropFilter: "blur(12px)",
    boxShadow: "0 1px 0 rgba(255,255,255,0.06)",
  },
  navInner: {
    maxWidth: "1100px",
    margin: "0 auto",
    padding: "16px 24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "16px",
  },
  navLeft: { display: "flex", alignItems: "center", gap: "10px" },
  logoBox: {
    width: "32px", height: "32px", borderRadius: "8px",
    background: "#0f5bd6", display: "flex",
    alignItems: "center", justifyContent: "center",
  },
  logoText: { color: "white", fontWeight: "700", fontSize: "12px" },
  brand: { fontWeight: "600", fontSize: "16px", color: "white" },
  navLinks: { display: "flex", gap: "32px" },
  navLink: {
    color: "rgba(255,255,255,0.6)", textDecoration: "none",
    fontSize: "14px", transition: "color 0.2s",
  },
  navRight: { display: "flex", gap: "10px", alignItems: "center" },
  btnOutline: {
    padding: "8px 16px", fontSize: "13px", fontWeight: "500",
    border: "1px solid rgba(255,255,255,0.25)", borderRadius: "8px",
    background: "transparent", color: "rgba(255,255,255,0.85)",
    cursor: "pointer", transition: "border-color 0.2s",
  },
  btnPrimary: {
    padding: "8px 18px", fontSize: "13px", fontWeight: "600",
    border: "none", borderRadius: "8px",
    background: "#2972e9", color: "white",
    cursor: "pointer", transition: "background 0.2s",
  },
  hamburger: {
    display: "none", // show via media query in real CSS
    flexDirection: "column", gap: "4px",
    background: "none", border: "none", cursor: "pointer", padding: "4px",
  },
  bar: {
    display: "block", width: "22px", height: "2px",
    background: "rgba(255,255,255,0.7)", borderRadius: "2px",
  },
  mobileMenu: {
    padding: "12px 24px 20px",
    background: "rgba(15,23,42,0.97)",
    display: "flex", flexDirection: "column", gap: "12px",
  },
  mobileLink: {
    color: "rgba(255,255,255,0.8)", textDecoration: "none",
    fontSize: "15px", padding: "6px 0",
  },

  /* HERO */
  hero: {
    maxWidth: "860px",
    margin: "0 auto",
    padding: "160px 24px 80px",
    textAlign: "center",
  },
  badge: {
    display: "inline-flex", alignItems: "center", gap: "8px",
    padding: "6px 16px", borderRadius: "100px",
    background: "rgba(46, 122, 243, 0.15)",
    border: "1px solid rgba(115, 156, 221, 0.35)",
    fontSize: "16px", color: "#b1d1f5",
    marginBottom: "28px",
  },
  badgeDot: {
    width: "7px", height: "7px", borderRadius: "50%",
    background: "#22C55E", display: "inline-block",
  },
  heroTitle: {
    fontSize: "clamp(32px, 5vw, 56px)", fontWeight: "700",
    lineHeight: "1.15", marginBottom: "20px", color: "#F8FAFC",
  },
  heroHighlight: { color: "#60A5FA" },
  heroSubtitle: {
    fontSize: "17px", lineHeight: "1.7",
    color: "rgba(255,255,255,0.55)", maxWidth: "600px",
    margin: "0 auto 36px",
  },
  heroCtas: { display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap", marginBottom: "64px" },
  ctaPrimary: {
    padding: "14px 28px", fontSize: "15px", fontWeight: "600",
    border: "none", borderRadius: "10px",
    background: "#3B82F6", color: "white", cursor: "pointer",
  },
  ctaSecondary: {
    padding: "14px 28px", fontSize: "15px",
    border: "1px solid rgba(255,255,255,0.2)", borderRadius: "10px",
    background: "transparent", color: "rgba(255,255,255,0.8)", cursor: "pointer",
  },
  statsRow: {
    display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap",
  },
  statCard: {
    padding: "20px 32px", borderRadius: "12px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.09)",
    display: "flex", flexDirection: "column", alignItems: "center", gap: "4px",
  },
  statValue: { fontSize: "26px", fontWeight: "700", color: "white" },
  statLabel: { fontSize: "12px", color: "rgba(255,255,255,0.45)" },

  /* SECTIONS */
  section: {
    maxWidth: "1100px", margin: "0 auto", padding: "80px 24px",
    textAlign: "center",
  },
  sectionEyebrow: {
    fontSize: "11px", letterSpacing: "2px", fontWeight: "600",
    color: "#60A5FA", marginBottom: "12px",
  },
  sectionTitle: {
    fontSize: "32px", fontWeight: "700", marginBottom: "48px",
    color: "#F8FAFC",
  },

  /* STEPS */
  stepsGrid: {
    display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
  },
  stepCard: {
    padding: "28px 24px", borderRadius: "14px",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.08)",
    textAlign: "left",
  },
  stepNum: {
    width: "36px", height: "36px", borderRadius: "10px",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: "16px", fontWeight: "700", color: "white",
    marginBottom: "16px",
  },
  stepTitle: { fontSize: "16px", fontWeight: "600", marginBottom: "8px", color: "#F1F5F9" },
  stepDesc: { fontSize: "13px", color: "rgba(255,255,255,0.5)", lineHeight: "1.6" },

  /* FEATURES */
  featuresGrid: {
    display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "16px",
  },
  featureCard: {
    padding: "24px", borderRadius: "14px",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.07)",
    textAlign: "left",
  },
  featureIcon: { fontSize: "24px", display: "block", marginBottom: "12px" },
  featureTitle: { fontSize: "15px", fontWeight: "600", marginBottom: "6px", color: "#F1F5F9" },
  featureDesc: { fontSize: "13px", color: "rgba(255,255,255,0.45)", lineHeight: "1.6" },

  /* CTA BANNER */
  ctaBanner: {
    textAlign: "center", padding: "80px 24px",
    background: "rgba(59,130,246,0.08)",
    borderTop: "1px solid rgba(59,130,246,0.15)",
    borderBottom: "1px solid rgba(59,130,246,0.15)",
  },
  ctaBannerTitle: { fontSize: "30px", fontWeight: "700", marginBottom: "12px" },
  ctaBannerSub: { color: "rgba(255,255,255,0.5)", marginBottom: "28px", fontSize: "15px" },

  /* FOOTER */
  footer: {
    textAlign: "center", padding: "28px 24px",
    borderTop: "1px solid rgba(255,255,255,0.06)",
  },
  footerText: { fontSize: "13px", color: "rgba(255,255,255,0.3)" },
};