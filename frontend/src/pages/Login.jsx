import { useState } from "react";
import { useNavigate } from "react-router-dom";

// ─── Storage helpers ──────────────────────────────────────────────────────────
const getUsers  = ()      => JSON.parse(localStorage.getItem("users")  || "[]");
const saveUsers = (users) => localStorage.setItem("users", JSON.stringify(users));

export default function Login() {
  const navigate = useNavigate();

  // "userLogin" | "userRegister" | "adminLogin" | "adminRegister"
  const [view, setView] = useState("userLogin");

  const [name,            setName]            = useState("");
  const [email,           setEmail]           = useState("");
  const [password,        setPassword]        = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phone,           setPhone]           = useState("");
  const [company,         setCompany]         = useState("");
  const [role,            setRole]            = useState("");
  const [showPw,          setShowPw]          = useState(false);
  const [showCpw,         setShowCpw]         = useState(false);
  const [loading,         setLoading]         = useState(false);
  const [errors,          setErrors]          = useState({});
  const [successMsg,      setSuccessMsg]      = useState("");

  const isAdmin    = view === "adminLogin"   || view === "adminRegister";
  const isRegister = view === "userRegister" || view === "adminRegister";
  const isLogin    = view === "userLogin"    || view === "adminLogin";

  const resetFields = () => {
    setName(""); setEmail(""); setPassword(""); setConfirmPassword("");
    setPhone(""); setCompany(""); setRole(""); setErrors({}); setSuccessMsg("");
    setShowPw(false); setShowCpw(false);
  };

  const switchView = (v) => { resetFields(); setView(v); };

  // ── Validation ───────────────────────────────────────────────────────────────
  const validate = () => {
    const e = {};
    if (isRegister) {
      if (!name.trim())    e.name    = "Full name is required";
      if (!phone.trim())   e.phone   = "Phone number is required";
      else if (!/^\+?[\d\s\-()]{7,15}$/.test(phone)) e.phone = "Enter a valid phone number";
      if (!company.trim()) e.company = "Company / business name is required";
      if (isAdmin && !role.trim()) e.role = "Your role / designation is required";
      if (!confirmPassword)                      e.confirmPassword = "Please confirm your password";
      else if (password !== confirmPassword)     e.confirmPassword = "Passwords do not match";
    }
    if (!email.trim())            e.email    = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = "Enter a valid email";
    if (!password)                e.password = "Password is required";
    else if (password.length < 6) e.password = "Minimum 6 characters";
    return e;
  };

  // ── Submit ───────────────────────────────────────────────────────────────────
  const handleSubmit = (evt) => {
    evt.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);

    setTimeout(() => {
      const users = getUsers();

      // ── REGISTER ────────────────────────────────────────────────────────────
      if (isRegister) {
        const exists = users.find(u => u.email === email);
        if (exists) {
          setErrors({ email: "An account with this email already exists." });
          setLoading(false);
          return;
        }
        const newUser = {
          name, email, phone, company, password,
          accountType: isAdmin ? "admin" : "user",
          ...(isAdmin ? { role } : {}),
        };
        saveUsers([...users, newUser]);
        setLoading(false);
        setSuccessMsg("✅ Account created! You can now sign in.");
        setTimeout(() => switchView(isAdmin ? "adminLogin" : "userLogin"), 1800);
        return;
      }

      // ── LOGIN ────────────────────────────────────────────────────────────────
      const user = users.find(u => u.email === email && u.password === password);

      if (!user) {
        setErrors({ email: "Invalid email or password. Please try again." });
        setLoading(false);
        return;
      }

      if (isAdmin && user.accountType !== "admin") {
        setErrors({ email: "This email is not registered as an admin account." });
        setLoading(false);
        return;
      }
      if (!isAdmin && user.accountType === "admin") {
        setErrors({ email: "Admin accounts must sign in via the Admin tab." });
        setLoading(false);
        return;
      }

      localStorage.setItem("userName",  user.name);
      localStorage.setItem("userEmail", user.email);
      localStorage.setItem("userData",  JSON.stringify(user));

      if (user.accountType === "admin") {
        localStorage.setItem("adminLoggedIn", "true");
        setLoading(false);
        navigate("/admin");
      } else {
        localStorage.removeItem("adminLoggedIn");
        setLoading(false);
        navigate("/questionnaire");
      }
    }, 900);
  };

  const EyeBtn = ({ show, toggle }) => (
    <button type="button" style={s.eyeBtn} onClick={toggle} tabIndex={-1}>
      {show ? "🙈" : "👁"}
    </button>
  );

  const topTab = isAdmin ? "admin" : "user";

  return (
    <div style={s.page}>

      {/* NAVBAR */}
      <nav style={s.navbar}>
        <div style={s.navLogo}>
          <div style={s.logoBox}><span style={s.logoText}>IT</span></div>
          <span style={s.brand}>SmartIT Advisor</span>
        </div>
        <button style={s.backBtn} onClick={() => navigate("/")}>← Back to home</button>
      </nav>

      {/* SPLIT LAYOUT */}
      <div style={s.splitWrap}>

        {/* LEFT PANEL */}
        <div style={s.leftPanel}>
          <div style={s.leftLogoBox}><span style={s.logoText}>IT</span></div>
          <h2 style={s.leftTitle}>{isAdmin ? "Admin Portal" : "Welcome back"}</h2>
          <p style={s.leftSub}>
            {isAdmin
              ? "Manage your SmartIT agency — clients, services, and insights all in one place."
              : "Sign in to get your personalized IT service recommendations."}
          </p>

          <ul style={s.featureList}>
            {(isAdmin
              ? ["Manage all client submissions", "View AI recommendations", "Track service requests", "Full agency analytics"]
              : ["AI-powered recommendations", "Personalized to your business", "Results in under 3 minutes", "Secure & private"]
            ).map(f => (
              <li key={f} style={s.featureItem}>
                <span style={isAdmin ? s.checkDotPurple : s.checkDot} />{f}
              </li>
            ))}
          </ul>

          {isAdmin ? (
            <div style={s.adminInfoBox}>
              <p style={s.adminInfoTitle}>🔐 Admin Access</p>
              <p style={s.adminInfoText}>
                Admin accounts must be registered separately with your agency and company details.
                Once registered, use the <strong>Admin → Sign In</strong> tab to access the dashboard.
              </p>
              <p style={s.adminInfoText}>
                Regular users cannot access the admin panel — account types are verified on sign in.
              </p>
            </div>
          ) : (
            <div style={s.testimonial}>
              <p style={s.testimonialText}>"Saved us weeks of IT research. The recommendations were spot-on for our startup!"</p>
              <div style={s.testimonialAuthor}>
                <div style={s.avatar}>RK</div>
                <div>
                  <p style={s.authorName}>Raj Kumar</p>
                  <p style={s.authorRole}>CTO, TechStartup</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT: CARD */}
        <div style={s.card}>

          {/* TOP TABS: User / Admin */}
          <div style={s.topTabs}>
            <button
              style={{ ...s.topTab, ...(topTab === "user" ? s.topTabActiveUser : {}) }}
              onClick={() => switchView("userLogin")}
            >
              👤 User
            </button>
            <button
              style={{ ...s.topTab, ...(topTab === "admin" ? s.topTabActiveAdmin : {}) }}
              onClick={() => switchView("adminLogin")}
            >
              🛡️ Admin
            </button>
          </div>

          {/* SUB TABS: Sign In / Register */}
          <div style={s.subTabs}>
            <button
              style={{ ...s.subTab, ...(isLogin ? s.subTabActive : {}) }}
              onClick={() => switchView(isAdmin ? "adminLogin" : "userLogin")}
            >
              Sign In
            </button>
            <button
              style={{ ...s.subTab, ...(isRegister ? s.subTabActive : {}) }}
              onClick={() => switchView(isAdmin ? "adminRegister" : "userRegister")}
            >
              Register
            </button>
          </div>

          <div style={s.cardBody}>

            {successMsg && <div style={s.successBanner}>{successMsg}</div>}

            <h2 style={s.cardTitle}>
              {view === "userLogin"     && "Sign in to your account"}
              {view === "userRegister"  && "Create your account"}
              {view === "adminLogin"    && "Admin Sign In"}
              {view === "adminRegister" && "Register Admin Account"}
            </h2>
            <p style={s.cardSub}>
              {view === "userLogin"     && "Enter your credentials to continue"}
              {view === "userRegister"  && "Fill in your details to get started"}
              {view === "adminLogin"    && "Sign in with your registered admin credentials"}
              {view === "adminRegister" && "Register with your agency & company details"}
            </p>

            <form onSubmit={handleSubmit} style={s.form} noValidate>

              {/* Register-only fields */}
              {isRegister && (
                <>
                  <div style={s.fieldGroup}>
                    <label style={s.label}>FULL NAME</label>
                    <input style={{ ...s.input, ...(errors.name ? s.inputError : {}) }}
                      placeholder="John Doe" value={name} onChange={e => setName(e.target.value)} />
                    {errors.name && <span style={s.errorMsg}>{errors.name}</span>}
                  </div>

                  <div style={s.fieldGroup}>
                    <label style={s.label}>PHONE NUMBER</label>
                    <input style={{ ...s.input, ...(errors.phone ? s.inputError : {}) }}
                      placeholder="+977 98XXXXXXXX" value={phone} onChange={e => setPhone(e.target.value)} />
                    {errors.phone && <span style={s.errorMsg}>{errors.phone}</span>}
                  </div>

                  <div style={s.fieldGroup}>
                    <label style={s.label}>{isAdmin ? "AGENCY / COMPANY NAME" : "COMPANY / BUSINESS NAME"}</label>
                    <input style={{ ...s.input, ...(errors.company ? s.inputError : {}) }}
                      placeholder={isAdmin ? "Your agency name" : "Your company or business"}
                      value={company} onChange={e => setCompany(e.target.value)} />
                    {errors.company && <span style={s.errorMsg}>{errors.company}</span>}
                  </div>

                  {isAdmin && (
                    <div style={s.fieldGroup}>
                      <label style={s.label}>YOUR ROLE / DESIGNATION</label>
                      <input style={{ ...s.input, ...(errors.role ? s.inputError : {}) }}
                        placeholder="e.g. CEO, IT Manager, Director"
                        value={role} onChange={e => setRole(e.target.value)} />
                      {errors.role && <span style={s.errorMsg}>{errors.role}</span>}
                    </div>
                  )}
                </>
              )}

              {/* Email */}
              <div style={s.fieldGroup}>
                <label style={s.label}>EMAIL ADDRESS</label>
                <input style={{ ...s.input, ...(errors.email ? s.inputError : {}) }}
                  placeholder={isAdmin ? "admin@yourcompany.com" : "you@example.com"}
                  type="email" value={email} onChange={e => setEmail(e.target.value)} />
                {errors.email && <span style={s.errorMsg}>{errors.email}</span>}
              </div>

              {/* Password */}
              <div style={s.fieldGroup}>
                <div style={s.labelRow}>
                  <label style={s.label}>PASSWORD</label>
                  {isLogin && <button type="button" style={s.forgotBtn}>Forgot password?</button>}
                </div>
                <div style={s.inputWrap}>
                  <input
                    style={{ ...s.input, paddingRight: "44px", ...(errors.password ? s.inputError : {}) }}
                    placeholder="••••••••" type={showPw ? "text" : "password"}
                    value={password} onChange={e => setPassword(e.target.value)} />
                  <EyeBtn show={showPw} toggle={() => setShowPw(!showPw)} />
                </div>
                {errors.password && <span style={s.errorMsg}>{errors.password}</span>}
              </div>

              {/* Confirm password (register only) */}
              {isRegister && (
                <div style={s.fieldGroup}>
                  <label style={s.label}>CONFIRM PASSWORD</label>
                  <div style={s.inputWrap}>
                    <input
                      style={{ ...s.input, paddingRight: "44px", ...(errors.confirmPassword ? s.inputError : {}) }}
                      placeholder="••••••••" type={showCpw ? "text" : "password"}
                      value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
                    <EyeBtn show={showCpw} toggle={() => setShowCpw(!showCpw)} />
                  </div>
                  {errors.confirmPassword && <span style={s.errorMsg}>{errors.confirmPassword}</span>}
                </div>
              )}

              <button
                type="submit"
                style={{ ...s.submitBtn, ...(isAdmin ? s.submitBtnAdmin : {}) }}
                disabled={loading}
              >
                {loading
                  ? <span style={s.loadingRow}><span style={s.spinner} /> Processing...</span>
                  : isRegister ? "Create Account →" : "Sign In →"
                }
              </button>
            </form>

            {/* Google only for regular users */}
            {!isAdmin && (
              <>
                <div style={s.divider}>
                  <span style={s.dividerLine} /><span style={s.dividerText}>OR</span><span style={s.dividerLine} />
                </div>
                <button style={s.googleBtn}>
                  <svg width="16" height="16" viewBox="0 0 48 48" style={{ flexShrink: 0 }}>
                    <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.2l6.7-6.7C35.7 2.3 30.2 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.8 6c1.8-5.4 6.9-9.8 13.5-9.8z"/>
                    <path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h12.4c-.5 2.8-2.1 5.2-4.5 6.8l7 5.4c4.1-3.8 6.6-9.4 6.6-16.2z"/>
                    <path fill="#FBBC05" d="M10.5 28.5c-.5-1.5-.8-3.1-.8-4.8s.3-3.3.8-4.8l-7.8-6C1 16 0 19.9 0 24s1 8 2.7 11.1l7.8-6.6z"/>
                    <path fill="#34A853" d="M24 48c6.2 0 11.4-2 15.2-5.5l-7-5.4c-2.1 1.4-4.7 2.2-8.2 2.2-6.6 0-12.1-4.4-14-10.2l-7.8 6C6.6 42.6 14.6 48 24 48z"/>
                  </svg>
                  Continue with Google
                </button>
              </>
            )}

            <p style={s.switchText}>
              {isLogin ? (
                <>Don't have an account?{" "}
                  <button type="button" style={s.switchBtn}
                    onClick={() => switchView(isAdmin ? "adminRegister" : "userRegister")}>
                    Register here
                  </button>
                </>
              ) : (
                <>Already have an account?{" "}
                  <button type="button" style={s.switchBtn}
                    onClick={() => switchView(isAdmin ? "adminLogin" : "userLogin")}>
                    Sign in
                  </button>
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── STYLES ───────────────────────────────────────────────────────────────────
const s = {
  page:        { minHeight: "100vh", background: "#040f2b", fontFamily: "'Inter','Segoe UI',Arial,sans-serif", color: "#F8FAFC", display: "flex", flexDirection: "column" },
  navbar:      { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 32px", background: "rgba(15,23,42,0.8)", backdropFilter: "blur(10px)", borderBottom: "1px solid rgba(255,255,255,0.06)" },
  navLogo:     { display: "flex", alignItems: "center", gap: "10px" },
  logoBox:     { width: "30px", height: "30px", borderRadius: "8px", background: "#3B82F6", display: "flex", alignItems: "center", justifyContent: "center" },
  logoText:    { color: "white", fontWeight: "700", fontSize: "11px" },
  brand:       { fontWeight: "600", fontSize: "15px", color: "white" },
  backBtn:     { background: "transparent", border: "none", color: "rgba(255,255,255,0.55)", fontSize: "13px", cursor: "pointer", padding: "6px 12px", borderRadius: "8px" },

  splitWrap:   { flex: 1, display: "flex", maxWidth: "980px", margin: "0 auto", padding: "48px 24px", gap: "36px", alignItems: "center", width: "100%", boxSizing: "border-box" },

  leftPanel:      { flex: "0 0 300px", display: "flex", flexDirection: "column", gap: "16px" },
  leftLogoBox:    { width: "40px", height: "40px", borderRadius: "10px", background: "#3B82F6", display: "flex", alignItems: "center", justifyContent: "center" },
  leftTitle:      { fontSize: "26px", fontWeight: "700", margin: 0, color: "#F8FAFC" },
  leftSub:        { fontSize: "14px", color: "rgba(255,255,255,0.5)", margin: 0, lineHeight: "1.6" },
  featureList:    { listStyle: "none", padding: 0, margin: "8px 0", display: "flex", flexDirection: "column", gap: "10px" },
  featureItem:    { display: "flex", alignItems: "center", gap: "10px", fontSize: "14px", color: "rgba(255,255,255,0.7)" },
  checkDot:       { width: "8px", height: "8px", borderRadius: "50%", background: "#22C55E", flexShrink: 0 },
  checkDotPurple: { width: "8px", height: "8px", borderRadius: "50%", background: "#818CF8", flexShrink: 0 },

  testimonial:       { padding: "16px 20px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px" },
  testimonialText:   { fontSize: "13px", color: "rgba(255,255,255,0.65)", lineHeight: "1.6", margin: "0 0 12px", fontStyle: "italic" },
  testimonialAuthor: { display: "flex", alignItems: "center", gap: "10px" },
  avatar:      { width: "32px", height: "32px", borderRadius: "50%", background: "#3B82F6", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "700", color: "white", flexShrink: 0 },
  authorName:  { fontSize: "12px", fontWeight: "600", margin: 0, color: "#F1F5F9" },
  authorRole:  { fontSize: "11px", color: "rgba(255,255,255,0.4)", margin: 0 },

  adminInfoBox:   { padding: "16px 18px", background: "rgba(99,102,241,0.1)", border: "1.5px solid rgba(99,102,241,0.3)", borderRadius: "12px", display: "flex", flexDirection: "column", gap: "10px" },
  adminInfoTitle: { fontSize: "13px", fontWeight: "700", color: "#A5B4FC", margin: 0 },
  adminInfoText:  { fontSize: "12px", color: "rgba(255,255,255,0.55)", margin: 0, lineHeight: "1.6" },

  card:    { flex: 1, background: "white", borderRadius: "16px", overflow: "hidden", boxShadow: "0 24px 60px rgba(0,0,0,0.4)", maxWidth: "460px" },

  topTabs:           { display: "flex", borderBottom: "2px solid #E2E8F0" },
  topTab:            { flex: 1, padding: "14px", border: "none", cursor: "pointer", fontSize: "13px", fontWeight: "600", background: "#F8FAFC", color: "#94A3B8", transition: "all 0.2s" },
  topTabActiveUser:  { background: "white", color: "#3B82F6", borderBottom: "2px solid #3B82F6", marginBottom: "-2px" },
  topTabActiveAdmin: { background: "white", color: "#6366F1", borderBottom: "2px solid #6366F1", marginBottom: "-2px" },

  subTabs:      { display: "flex", background: "#F1F5F9" },
  subTab:       { flex: 1, padding: "10px", border: "none", cursor: "pointer", fontSize: "12px", fontWeight: "600", background: "transparent", color: "#94A3B8", transition: "all 0.2s" },
  subTabActive: { background: "white", color: "#0F172A", boxShadow: "0 1px 4px rgba(0,0,0,0.08)" },

  cardBody:      { padding: "24px 28px 24px" },
  cardTitle:     { fontSize: "19px", fontWeight: "700", margin: "0 0 4px", color: "#0F172A" },
  cardSub:       { fontSize: "13px", color: "#94A3B8", margin: "0 0 20px" },
  successBanner: { background: "#F0FDF4", border: "1px solid #86EFAC", borderRadius: "8px", padding: "10px 14px", fontSize: "13px", color: "#166534", marginBottom: "16px", fontWeight: "500" },

  form:         { display: "flex", flexDirection: "column", gap: "14px" },
  fieldGroup:   { display: "flex", flexDirection: "column", gap: "5px" },
  labelRow:     { display: "flex", justifyContent: "space-between", alignItems: "center" },
  label:        { fontSize: "10px", fontWeight: "600", color: "#64748B", letterSpacing: "0.8px" },
  forgotBtn:    { background: "none", border: "none", cursor: "pointer", fontSize: "11px", color: "#3B82F6", padding: 0 },
  inputWrap:    { position: "relative" },
  input:        { width: "100%", padding: "10px 12px", border: "1.5px solid #E2E8F0", borderRadius: "8px", fontSize: "14px", color: "#0F172A", outline: "none", boxSizing: "border-box", background: "#FAFAFA", transition: "border-color 0.2s" },
  inputError:   { borderColor: "#EF4444" },
  errorMsg:     { fontSize: "11px", color: "#EF4444" },
  eyeBtn:       { position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", fontSize: "14px", padding: 0 },

  submitBtn:      { padding: "12px", fontSize: "14px", fontWeight: "700", border: "none", borderRadius: "9px", background: "#3B82F6", color: "white", cursor: "pointer", marginTop: "4px", transition: "background 0.2s" },
  submitBtnAdmin: { background: "#6366F1" },

  loadingRow: { display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" },
  spinner:    { display: "inline-block", width: "14px", height: "14px", border: "2px solid rgba(255,255,255,0.3)", borderTop: "2px solid white", borderRadius: "50%", animation: "spin 0.7s linear infinite" },

  divider:     { display: "flex", alignItems: "center", gap: "12px", margin: "18px 0" },
  dividerLine: { flex: 1, height: "1px", background: "#E2E8F0" },
  dividerText: { fontSize: "11px", color: "#94A3B8" },
  googleBtn:   { width: "100%", padding: "11px", border: "1.5px solid #E2E8F0", borderRadius: "9px", background: "white", cursor: "pointer", fontSize: "13px", fontWeight: "500", color: "#374151", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" },

  switchText: { textAlign: "center", fontSize: "13px", color: "#94A3B8", margin: "16px 0 0" },
  switchBtn:  { background: "none", border: "none", color: "#3B82F6", cursor: "pointer", fontSize: "13px", fontWeight: "600", padding: 0 },
};