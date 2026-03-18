import { useState } from "react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell,
} from "recharts";

/* ── GLOBAL CSS ──────────────────────────────────────────────────────────── */
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; background: #f0f2f5; color: #0f172a; }
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 3px; }
  ::selection { background: #6366f133; }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
  .fade-up { animation: fadeUp 0.6s ease forwards; }
  .fade-up-1 { animation: fadeUp 0.6s 0.1s ease forwards; opacity: 0; }
  .fade-up-2 { animation: fadeUp 0.6s 0.2s ease forwards; opacity: 0; }
  .fade-up-3 { animation: fadeUp 0.6s 0.3s ease forwards; opacity: 0; }
  .fade-up-4 { animation: fadeUp 0.6s 0.4s ease forwards; opacity: 0; }
  input:focus { outline: none; border-color: #6366f1 !important; box-shadow: 0 0 0 3px rgba(99,102,241,0.1) !important; }
  button { cursor: pointer; border: none; font-family: inherit; }
`;

/* ── DESIGN TOKENS ───────────────────────────────────────────────────────── */
const T = {
  bg: "#f0f2f5",
  card: "#ffffff",
  accent: "#6366f1",
  accentDark: "#4f46e5",
  accentLight: "#eef2ff",
  accentMid: "#818cf8",
  text: "#0f172a",
  textMid: "#475569",
  textLight: "#94a3b8",
  border: "#e2e8f0",
  borderLight: "#f1f5f9",
  green: "#10b981",
  greenBg: "#ecfdf5",
  red: "#ef4444",
  amber: "#f59e0b",
  shadow: "0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.06)",
  shadowMd: "0 4px 6px -1px rgba(0,0,0,0.07), 0 2px 4px -2px rgba(0,0,0,0.05)",
  shadowLg: "0 10px 25px -3px rgba(0,0,0,0.08), 0 4px 6px -4px rgba(0,0,0,0.05)",
  radius: 16,
  radiusSm: 10,
};

/* ── DATA ────────────────────────────────────────────────────────────────── */
const DEMO_USERS = [
  { id: "user_1", email: "me@nexa.com", password: "1234", name: "Boss", role: "ADMIN" },
];

const PLATFORMS = [
  { name: "Shopee", color: "#ee4d2d", orders: 389, revenue: "RM 45.6K", growth: "+24%", icon: "🟠" },
  { name: "TikTok", color: "#010101", orders: 312, revenue: "RM 28.9K", growth: "+38%", icon: "⚫" },
  { name: "Shopify", color: "#96bf48", orders: 248, revenue: "RM 35.2K", growth: "+12%", icon: "🟢" },
  { name: "Lazada", color: "#0f146d", orders: 186, revenue: "RM 22.1K", growth: "+8%", icon: "🔵" },
  { name: "Amazon", color: "#ff9900", orders: 113, revenue: "RM 11.1K", growth: "+15%", icon: "🟡" },
];

const REVENUE_CHART = [
  { m: "Jan", revenue: 89, orders: 820 },
  { m: "Feb", revenue: 102, orders: 940 },
  { m: "Mar", revenue: 118, orders: 1050 },
  { m: "Apr", revenue: 108, orders: 980 },
  { m: "May", revenue: 132, orders: 1180 },
  { m: "Jun", revenue: 143, orders: 1248 },
];

const PIE_DATA = [
  { name: "Shopee", value: 32, color: "#ee4d2d" },
  { name: "Shopify", value: 24, color: "#96bf48" },
  { name: "TikTok", value: 20, color: "#010101" },
  { name: "Lazada", value: 15, color: "#0f146d" },
  { name: "Amazon", value: 9, color: "#ff9900" },
];

const FEATURES = [
  { icon: "🔗", title: "API Connectors", desc: "5 platforms, auto-refresh tokens, webhook engine" },
  { icon: "📊", title: "Analytics Dashboard", desc: "Unified GMV, cross-platform comparison" },
  { icon: "🤖", title: "AI Analytics Bot", desc: "Natural language queries, instant insights" },
  { icon: "📦", title: "Order Management", desc: "Unified feed, split fulfilment, bulk actions" },
  { icon: "🗃️", title: "SQL Workspace", desc: "Custom queries, 50+ templates, reports" },
  { icon: "🏷️", title: "Product Catalogue", desc: "Master catalogue, variant matrix, DAM" },
  { icon: "👥", title: "Customer Hub", desc: "Unified profiles, segmentation, PDPA" },
  { icon: "💳", title: "Payments", desc: "FPX, GrabPay, BNPL, multi-gateway" },
];

/* ── REUSABLE COMPONENTS ─────────────────────────────────────────────────── */
function Card({ children, style, hover, ...rest }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      style={{
        background: T.card, borderRadius: T.radius, padding: 24,
        border: `1px solid ${T.border}`,
        boxShadow: hovered && hover ? T.shadowMd : T.shadow,
        transition: "all 0.2s ease",
        ...(hovered && hover ? { transform: "translateY(-2px)" } : {}),
        ...style,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      {...rest}
    >
      {children}
    </div>
  );
}

function Badge({ children, color, bg }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", padding: "3px 10px",
      borderRadius: 20, fontSize: 11, fontWeight: 600,
      background: bg || `${color}15`, color: color || T.accent,
    }}>
      {children}
    </span>
  );
}

function getRoleColor(role) {
  if (role === "ADMIN") return T.red;
  if (role === "MANAGER") return T.accent;
  return T.green;
}

/* ══════════════════════════════════════════════════════════════════════════ */
/*  LANDING PAGE                                                            */
/* ══════════════════════════════════════════════════════════════════════════ */
function LandingPage({ onLoginClick, onSignUpClick }) {
  return (
    <div style={{ minHeight: "100vh", background: T.bg }}>
      <style>{GLOBAL_CSS}</style>

      {/* ── NAV ─────────────────────────────────────────────────────────── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, height: 64,
        background: "rgba(255,255,255,0.8)", backdropFilter: "blur(20px)",
        borderBottom: `1px solid ${T.border}`,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <div style={{
          width: "100%", maxWidth: 1100, margin: "0 auto", padding: "0 24px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: `linear-gradient(135deg, ${T.accent}, ${T.accentMid})`,
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "#fff", fontWeight: 800, fontSize: 14,
            }}>N</div>
            <span style={{ fontWeight: 700, fontSize: 18, color: T.text, letterSpacing: -0.5 }}>
              Nexa<span style={{ color: T.accent }}>Commerce</span>
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {["Features", "Platforms", "Analytics"].map(item => (
              <button key={item} onClick={() => {
                const el = document.getElementById(item.toLowerCase());
                el?.scrollIntoView({ behavior: "smooth" });
              }} style={{
                padding: "7px 16px", borderRadius: 8, fontSize: 13, fontWeight: 500,
                background: "transparent", color: T.textMid, transition: "all 0.2s",
              }}
                onMouseEnter={e => { e.target.style.background = T.borderLight; e.target.style.color = T.text; }}
                onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.color = T.textMid; }}
              >{item}</button>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button onClick={onSignUpClick} style={{
              padding: "8px 20px", borderRadius: 10, fontSize: 13, fontWeight: 600,
              color: T.accent, background: "transparent",
              border: `1px solid ${T.border}`,
              transition: "all 0.2s",
            }}
              onMouseEnter={e => { e.target.style.borderColor = T.accent; e.target.style.background = T.accentLight; }}
              onMouseLeave={e => { e.target.style.borderColor = T.border; e.target.style.background = "transparent"; }}
            >Sign Up</button>
            <button onClick={onLoginClick} style={{
              padding: "8px 24px", borderRadius: 10, fontSize: 13, fontWeight: 600,
              color: "#fff", background: T.accent,
              boxShadow: `0 2px 8px ${T.accent}33`,
              transition: "all 0.2s",
            }}
              onMouseEnter={e => { e.target.style.background = T.accentDark; e.target.style.transform = "translateY(-1px)"; }}
              onMouseLeave={e => { e.target.style.background = T.accent; e.target.style.transform = "translateY(0)"; }}
            >Login →</button>
          </div>
        </div>
      </nav>

      {/* ── HERO ────────────────────────────────────────────────────────── */}
      <section style={{
        textAlign: "center",
        maxWidth: 900, margin: "0 auto", padding: "140px 24px 60px",
      }}>
        <div className="fade-up">
          <Badge color={T.accent} bg={T.accentLight}>🚀 Multi-Channel Commerce Platform</Badge>
        </div>
        <h1 className="fade-up-1" style={{
          fontSize: 52, fontWeight: 800, lineHeight: 1.1,
          color: T.text, marginTop: 20, letterSpacing: -1.5,
        }}>
          The Unified Commerce OS<br />
          <span style={{ color: T.accent }}>for Southeast Asia</span>
        </h1>
        <p className="fade-up-2" style={{
          fontSize: 17, color: T.textMid, marginTop: 20,
          maxWidth: 560, margin: "20px auto 0", lineHeight: 1.7,
        }}>
          Connect Shopee, TikTok, Lazada, Amazon & Shopify in one dashboard.
          Real-time analytics, AI-powered insights, and unified order management.
        </p>
        <div className="fade-up-3" style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 32 }}>
          <button onClick={onLoginClick} style={{
            padding: "12px 32px", borderRadius: 12, fontSize: 15, fontWeight: 600,
            color: "#fff", background: `linear-gradient(135deg, ${T.accent}, ${T.accentDark})`,
            boxShadow: `0 4px 14px ${T.accent}40`,
            transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = `0 6px 20px ${T.accent}50`; }}
            onMouseLeave={e => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = `0 4px 14px ${T.accent}40`; }}
          >Get Started Free</button>
          <button onClick={() => document.getElementById("analytics")?.scrollIntoView({ behavior: "smooth" })}
            style={{
              padding: "12px 28px", borderRadius: 12, fontSize: 15, fontWeight: 600,
              color: T.textMid, background: T.card, border: `1px solid ${T.border}`,
              transition: "all 0.2s",
            }}
            onMouseEnter={e => { e.target.style.borderColor = T.accent; e.target.style.color = T.accent; }}
            onMouseLeave={e => { e.target.style.borderColor = T.border; e.target.style.color = T.textMid; }}
          >View Demo ↓</button>
        </div>

        {/* Stats Row */}
        <div className="fade-up-4" style={{
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginTop: 56,
        }}>
          {[
            { label: "Platforms", value: "5", icon: "🔗" },
            { label: "Development", value: "18 mo", icon: "📅" },
            { label: "SEA TAM", value: "USD 230B", icon: "🌏" },
            { label: "Uptime SLA", value: "99.9%", icon: "⚡" },
          ].map(s => (
            <Card key={s.label} style={{ padding: 20, textAlign: "center" }} hover>
              <div style={{ fontSize: 22, marginBottom: 8 }}>{s.icon}</div>
              <div style={{ fontSize: 24, fontWeight: 800, color: T.text }}>{s.value}</div>
              <div style={{ fontSize: 12, fontWeight: 500, color: T.textLight, marginTop: 4, textTransform: "uppercase", letterSpacing: 0.5 }}>{s.label}</div>
            </Card>
          ))}
        </div>
      </section>

      {/* ── ANALYTICS PREVIEW ───────────────────────────────────────────── */}
      <section id="analytics" style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px 80px" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <Badge color={T.green} bg={T.greenBg}>📊 Live Analytics</Badge>
          <h2 style={{ fontSize: 32, fontWeight: 800, color: T.text, marginTop: 12, letterSpacing: -0.5 }}>
            Real-Time Performance Dashboard
          </h2>
          <p style={{ color: T.textMid, marginTop: 8, fontSize: 15 }}>
            Monitor all your channels from a single unified view
          </p>
        </div>

        {/* Stats Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 20 }}>
          {[
            { title: "Total Revenue", value: "RM 142,890", change: "+18.2%", sub: "vs last month" },
            { title: "Total Orders", value: "1,248", change: "+12.5%", sub: "across all channels" },
            { title: "Active Products", value: "386", change: "+5", sub: "in 5 channels" },
            { title: "Customers", value: "12,548", change: "+340", sub: "this month" },
          ].map(s => (
            <Card key={s.title} style={{ padding: 20 }}>
              <div style={{ fontSize: 12, fontWeight: 500, color: T.textLight, marginBottom: 8 }}>{s.title}</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                <span style={{ fontSize: 26, fontWeight: 800, color: T.text }}>{s.value}</span>
                <Badge color={T.green} bg={T.greenBg}>{s.change}</Badge>
              </div>
              <div style={{ fontSize: 12, color: T.textLight, marginTop: 6 }}>{s.sub}</div>
            </Card>
          ))}
        </div>

        {/* Charts Row */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16 }}>
          <Card style={{ padding: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: T.text }}>Revenue Trend</h3>
                <p style={{ fontSize: 12, color: T.textLight, marginTop: 2 }}>Monthly Revenue (RM &apos;000)</p>
              </div>
              <Badge color={T.accent}>Last 6 months</Badge>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={REVENUE_CHART}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={T.accent} stopOpacity={0.2} />
                    <stop offset="100%" stopColor={T.accent} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="m" tick={{ fontSize: 12, fill: T.textLight }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: T.textLight }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ borderRadius: 10, border: `1px solid ${T.border}`, boxShadow: T.shadowMd, fontSize: 13 }}
                  formatter={(v) => [`RM ${v}K`, "Revenue"]}
                />
                <Area type="monotone" dataKey="revenue" stroke={T.accent} strokeWidth={2.5} fill="url(#revGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </Card>

          <Card style={{ padding: 24 }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: T.text, marginBottom: 4 }}>Order Distribution</h3>
            <p style={{ fontSize: 12, color: T.textLight, marginBottom: 12 }}>By platform</p>
            <ResponsiveContainer width="100%" height={150}>
              <PieChart>
                <Pie data={PIE_DATA} cx="50%" cy="50%" innerRadius={40} outerRadius={65} dataKey="value" strokeWidth={2} stroke={T.card}>
                  {PIE_DATA.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip formatter={(v) => [`${v}%`, ""]} contentStyle={{ borderRadius: 8, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 8 }}>
              {PIE_DATA.map(p => (
                <div key={p.name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 12 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: p.color }} />
                    <span style={{ color: T.textMid }}>{p.name}</span>
                  </div>
                  <span style={{ fontWeight: 600, color: T.text }}>{p.value}%</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* ── PLATFORMS ────────────────────────────────────────────────────── */}
      <section id="platforms" style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px 80px" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <Badge color={T.amber} bg="#fffbeb">🔗 Connected Platforms</Badge>
          <h2 style={{ fontSize: 32, fontWeight: 800, color: T.text, marginTop: 12, letterSpacing: -0.5 }}>
            Five Channels, One Dashboard
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16 }}>
          {PLATFORMS.map(p => (
            <Card key={p.name} hover style={{ padding: 20, textAlign: "center", borderTop: `3px solid ${p.color}` }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{p.icon}</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: T.text }}>{p.name}</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: T.text, marginTop: 10 }}>{p.orders}</div>
              <div style={{ fontSize: 11, color: T.textLight, textTransform: "uppercase", letterSpacing: 0.5 }}>orders</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: p.color, marginTop: 6 }}>{p.revenue}</div>
              <div style={{ marginTop: 10 }}>
                <Badge color={T.green} bg={T.greenBg}>{p.growth}</Badge>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────────────────────────────────── */}
      <section id="features" style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px 80px" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <Badge color={T.accent} bg={T.accentLight}>⚡ Core Features</Badge>
          <h2 style={{ fontSize: 32, fontWeight: 800, color: T.text, marginTop: 12, letterSpacing: -0.5 }}>
            Everything You Need to Scale
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
          {FEATURES.map(f => (
            <Card key={f.title} hover style={{ padding: 24 }}>
              <div style={{
                width: 44, height: 44, borderRadius: 12, background: T.accentLight,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 20, marginBottom: 14,
              }}>{f.icon}</div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: T.text, marginBottom: 6 }}>{f.title}</h3>
              <p style={{ fontSize: 13, color: T.textMid, lineHeight: 1.5 }}>{f.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px 80px" }}>
        <Card style={{
          padding: "56px 40px", textAlign: "center",
          background: `linear-gradient(135deg, ${T.accent}, ${T.accentDark})`,
          border: "none",
        }}>
          <h2 style={{ fontSize: 32, fontWeight: 800, color: "#fff", letterSpacing: -0.5 }}>
            Ready to Unify Your Commerce?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 16, marginTop: 12, maxWidth: 480, margin: "12px auto 0" }}>
            Login to access your multi-channel dashboard with real-time analytics and AI-powered insights.
          </p>
          <button onClick={onLoginClick} style={{
            padding: "14px 40px", borderRadius: 12, fontSize: 16, fontWeight: 700,
            color: T.accent, background: "#fff", marginTop: 28,
            boxShadow: "0 4px 14px rgba(0,0,0,0.15)",
            transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 6px 20px rgba(0,0,0,0.2)"; }}
            onMouseLeave={e => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "0 4px 14px rgba(0,0,0,0.15)"; }}
          >Login to Dashboard →</button>
        </Card>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────────────────── */}
      <footer style={{
        borderTop: `1px solid ${T.border}`, padding: "32px 24px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        maxWidth: 1100, margin: "0 auto",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{
            width: 28, height: 28, borderRadius: 8,
            background: `linear-gradient(135deg, ${T.accent}, ${T.accentMid})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "#fff", fontWeight: 800, fontSize: 11,
          }}>N</div>
          <span style={{ fontWeight: 600, fontSize: 14, color: T.textMid }}>NexaCommerce SEA</span>
        </div>
        <div style={{ display: "flex", gap: 20, fontSize: 13, color: T.textLight }}>
          {["Shopify", "TikTok", "Shopee", "Lazada", "Amazon"].map(p => (
            <span key={p}>{p}</span>
          ))}
        </div>
        <span style={{ fontSize: 12, color: T.textLight }}>© 2026 NexaCommerce</span>
      </footer>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════ */
/*  LOGIN PAGE                                                              */
/* ══════════════════════════════════════════════════════════════════════════ */
function LoginPage({ onBack, onSignUpClick }) {
  const [email, setEmail] = useState(() => localStorage.getItem("nexa-remember-email") || "");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(() => !!localStorage.getItem("nexa-remember-email"));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const doLogin = (loginEmail, loginPassword) => {
    setLoading(true);
    setError("");

    // Check hardcoded users + users created via signup (stored in localStorage)
    const customUsers = JSON.parse(localStorage.getItem("nexa-custom-users") || "[]");
    const allUsers = [...DEMO_USERS, ...customUsers];
    const user = allUsers.find(u => u.email === loginEmail && u.password === loginPassword);
    if (!user) {
      setError("Invalid email or password");
      setLoading(false);
      return;
    }

    // Save or clear remembered email
    if (rememberMe) {
      localStorage.setItem("nexa-remember-email", loginEmail);
    } else {
      localStorage.removeItem("nexa-remember-email");
    }

    // Redirect to Malaysia ERP login endpoint — sets cookies and redirects to /dashboard
    const params = new URLSearchParams({ email: loginEmail, password: loginPassword });
    window.location.href = `https://malaysia-erp-8cc2.vercel.app/api/auth/login-redirect?${params.toString()}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    doLogin(email, password);
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "flex-start", justifyContent: "center",
      background: `linear-gradient(135deg, ${T.bg} 0%, #e0e7ff 50%, ${T.bg} 100%)`,
      padding: "60px 24px 40px",
    }}>
      <style>{GLOBAL_CSS}</style>

      <div style={{ width: "100%", maxWidth: 440 }} className="fade-up">
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{
            width: 56, height: 56, borderRadius: 16,
            background: `linear-gradient(135deg, ${T.accent}, ${T.accentDark})`,
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            marginBottom: 16, boxShadow: `0 8px 24px ${T.accent}33`,
          }}>
            <span style={{ color: "#fff", fontSize: 22, fontWeight: 800 }}>N</span>
          </div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: T.text, letterSpacing: -0.5 }}>
            Nexa<span style={{ color: T.accent }}>Commerce</span> SEA
          </h1>
          <p style={{ color: T.textLight, fontSize: 14, marginTop: 4 }}>Multi-Channel Commerce Platform</p>
        </div>

        {/* Form Card */}
        <Card style={{ padding: 28, boxShadow: T.shadowLg }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: T.text, marginBottom: 20 }}>Sign in to your account</h2>

          {error && (
            <div style={{
              padding: "10px 14px", borderRadius: T.radiusSm, fontSize: 13, marginBottom: 16,
              background: "#fef2f2", color: T.red, border: "1px solid #fecaca",
            }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: T.textMid, marginBottom: 6 }}>Email address</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="Enter your email" required
                style={{
                  width: "100%", padding: "10px 14px", borderRadius: T.radiusSm,
                  border: `1px solid ${T.border}`, background: T.card,
                  color: T.text, fontSize: 14, transition: "all 0.2s",
                }} />
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: T.textMid, marginBottom: 6 }}>Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                placeholder="Enter your password" required
                style={{
                  width: "100%", padding: "10px 14px", borderRadius: T.radiusSm,
                  border: `1px solid ${T.border}`, background: T.card,
                  color: T.text, fontSize: 14, transition: "all 0.2s",
                }} />
            </div>

            {/* Remember Me */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
              <label style={{
                display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 13, color: T.textMid,
              }}>
                <div
                  onClick={() => setRememberMe(!rememberMe)}
                  style={{
                    width: 18, height: 18, borderRadius: 5, border: `2px solid ${rememberMe ? T.accent : T.border}`,
                    background: rememberMe ? T.accent : T.card,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "all 0.15s", cursor: "pointer", flexShrink: 0,
                  }}
                >
                  {rememberMe && (
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M2.5 6L5 8.5L9.5 3.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
                <span onClick={() => setRememberMe(!rememberMe)}>Remember me</span>
              </label>
              <button type="button" style={{
                background: "none", fontSize: 13, fontWeight: 500, color: T.accent, padding: 0,
                transition: "color 0.2s",
              }}
                onMouseEnter={e => { e.target.style.color = T.accentDark; }}
                onMouseLeave={e => { e.target.style.color = T.accent; }}
              >Forgot password?</button>
            </div>

            <button type="submit" disabled={loading} style={{
              width: "100%", padding: "11px 0", borderRadius: T.radiusSm,
              fontSize: 14, fontWeight: 600, color: "#fff",
              background: `linear-gradient(135deg, ${T.accent}, ${T.accentDark})`,
              opacity: loading ? 0.7 : 1, cursor: loading ? "not-allowed" : "pointer",
              boxShadow: `0 2px 8px ${T.accent}33`, transition: "all 0.2s",
            }}>
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          {/* Sign Up Link */}
          <div style={{ textAlign: "center", marginTop: 20 }}>
            <span style={{ fontSize: 13, color: T.textLight }}>Don&apos;t have an account? </span>
            <button onClick={onSignUpClick} style={{
              background: "none", fontSize: 13, fontWeight: 600, color: T.accent,
              padding: 0, transition: "color 0.2s",
            }}
              onMouseEnter={e => { e.target.style.color = T.accentDark; }}
              onMouseLeave={e => { e.target.style.color = T.accent; }}
            >Sign up</button>
          </div>
        </Card>

        {/* Back Link */}
        <div style={{ textAlign: "center", marginTop: 24 }}>
          <button onClick={onBack} style={{
            background: "none", color: T.textLight, fontSize: 13, fontWeight: 500,
            padding: "6px 12px", borderRadius: 6, transition: "color 0.2s",
          }}
            onMouseEnter={e => { e.target.style.color = T.accent; }}
            onMouseLeave={e => { e.target.style.color = T.textLight; }}
          >← Back to home</button>
        </div>

        {/* Platform badges */}
        <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 20, flexWrap: "wrap" }}>
          {["Shopify", "TikTok", "Shopee", "Lazada", "Amazon"].map(p => (
            <span key={p} style={{
              padding: "4px 12px", borderRadius: 20, fontSize: 11, fontWeight: 500,
              background: "rgba(99,102,241,0.08)", color: T.textMid,
            }}>{p}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════ */
/*  SIGN UP PAGE                                                            */
/* ══════════════════════════════════════════════════════════════════════════ */
function SignUpPage({ onBack, onLoginClick }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) { setError("Full name is required"); return; }
    if (!email.trim()) { setError("Email is required"); return; }
    if (password.length < 6) { setError("Password must be at least 6 characters"); return; }
    if (password !== confirmPassword) { setError("Passwords do not match"); return; }

    // Check if email already exists
    const existing = DEMO_USERS.find(u => u.email === email);
    if (existing) { setError("An account with this email already exists"); return; }

    setLoading(true);

    // Simulate account creation
    setTimeout(() => {
      const newUser = {
        id: `user_${Date.now()}`,
        email,
        password,
        name: name.trim(),
        role: "STAFF",
      };
      // Store in localStorage so it persists
      const stored = JSON.parse(localStorage.getItem("nexa-custom-users") || "[]");
      stored.push(newUser);
      localStorage.setItem("nexa-custom-users", JSON.stringify(stored));

      setLoading(false);
      setSuccess(true);
    }, 800);
  };

  const inputStyle = {
    width: "100%", padding: "10px 14px", borderRadius: T.radiusSm,
    border: `1px solid ${T.border}`, background: T.card,
    color: T.text, fontSize: 14, transition: "all 0.2s",
  };

  if (success) {
    return (
      <div style={{
        minHeight: "100vh", display: "flex", alignItems: "flex-start", justifyContent: "center",
        background: `linear-gradient(135deg, ${T.bg} 0%, #e0e7ff 50%, ${T.bg} 100%)`,
        padding: "60px 24px 40px",
      }}>
        <style>{GLOBAL_CSS}</style>
        <div style={{ width: "100%", maxWidth: 440 }} className="fade-up">
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <div style={{
              width: 56, height: 56, borderRadius: 16,
              background: `linear-gradient(135deg, ${T.green}, #059669)`,
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              marginBottom: 16, boxShadow: `0 8px 24px ${T.green}33`,
            }}>
              <span style={{ color: "#fff", fontSize: 26 }}>✓</span>
            </div>
            <h1 style={{ fontSize: 24, fontWeight: 800, color: T.text, letterSpacing: -0.5 }}>
              Account Created!
            </h1>
            <p style={{ color: T.textLight, fontSize: 14, marginTop: 8, lineHeight: 1.6 }}>
              Your account has been successfully created.<br />You can now sign in with your credentials.
            </p>
          </div>

          <Card style={{ padding: 28, boxShadow: T.shadowLg, textAlign: "center" }}>
            <div style={{
              display: "flex", alignItems: "center", gap: 14, padding: 16,
              borderRadius: T.radiusSm, background: T.bg, marginBottom: 20,
            }}>
              <div style={{
                width: 42, height: 42, borderRadius: "50%", background: T.accent,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "#fff", fontSize: 16, fontWeight: 700, flexShrink: 0,
              }}>{name.charAt(0).toUpperCase()}</div>
              <div style={{ textAlign: "left" }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: T.text }}>{name}</div>
                <div style={{ fontSize: 12, color: T.textLight }}>{email}</div>
              </div>
            </div>
            <button onClick={onLoginClick} style={{
              width: "100%", padding: "11px 0", borderRadius: T.radiusSm,
              fontSize: 14, fontWeight: 600, color: "#fff",
              background: `linear-gradient(135deg, ${T.accent}, ${T.accentDark})`,
              boxShadow: `0 2px 8px ${T.accent}33`, transition: "all 0.2s",
            }}
              onMouseEnter={e => { e.target.style.transform = "translateY(-1px)"; }}
              onMouseLeave={e => { e.target.style.transform = "translateY(0)"; }}
            >Continue to Sign In →</button>
          </Card>

          <div style={{ textAlign: "center", marginTop: 24 }}>
            <button onClick={onBack} style={{
              background: "none", color: T.textLight, fontSize: 13, fontWeight: 500,
              padding: "6px 12px", borderRadius: 6, transition: "color 0.2s",
            }}
              onMouseEnter={e => { e.target.style.color = T.accent; }}
              onMouseLeave={e => { e.target.style.color = T.textLight; }}
            >← Back to home</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "flex-start", justifyContent: "center",
      background: `linear-gradient(135deg, ${T.bg} 0%, #e0e7ff 50%, ${T.bg} 100%)`,
      padding: "60px 24px 40px",
    }}>
      <style>{GLOBAL_CSS}</style>

      <div style={{ width: "100%", maxWidth: 440 }} className="fade-up">
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{
            width: 56, height: 56, borderRadius: 16,
            background: `linear-gradient(135deg, ${T.accent}, ${T.accentDark})`,
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            marginBottom: 16, boxShadow: `0 8px 24px ${T.accent}33`,
          }}>
            <span style={{ color: "#fff", fontSize: 22, fontWeight: 800 }}>N</span>
          </div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: T.text, letterSpacing: -0.5 }}>
            Nexa<span style={{ color: T.accent }}>Commerce</span> SEA
          </h1>
          <p style={{ color: T.textLight, fontSize: 14, marginTop: 4 }}>Create your account</p>
        </div>

        {/* Form Card */}
        <Card style={{ padding: 28, boxShadow: T.shadowLg }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: T.text, marginBottom: 20 }}>Sign up for free</h2>

          {error && (
            <div style={{
              padding: "10px 14px", borderRadius: T.radiusSm, fontSize: 13, marginBottom: 16,
              background: "#fef2f2", color: T.red, border: "1px solid #fecaca",
            }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Full Name */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: T.textMid, marginBottom: 6 }}>Full name</label>
              <input type="text" value={name} onChange={e => setName(e.target.value)}
                placeholder="Enter your full name" required style={inputStyle} />
            </div>

            {/* Email */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: T.textMid, marginBottom: 6 }}>Email address</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="Enter your email" required style={inputStyle} />
            </div>

            {/* Password */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: T.textMid, marginBottom: 6 }}>Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                placeholder="At least 6 characters" required style={inputStyle} />
            </div>

            {/* Confirm Password */}
            <div style={{ marginBottom: 24 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: T.textMid, marginBottom: 6 }}>Confirm password</label>
              <input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your password" required style={inputStyle} />
            </div>

            {/* Submit */}
            <button type="submit" disabled={loading} style={{
              width: "100%", padding: "11px 0", borderRadius: T.radiusSm,
              fontSize: 14, fontWeight: 600, color: "#fff",
              background: `linear-gradient(135deg, ${T.accent}, ${T.accentDark})`,
              opacity: loading ? 0.7 : 1, cursor: loading ? "not-allowed" : "pointer",
              boxShadow: `0 2px 8px ${T.accent}33`, transition: "all 0.2s",
            }}>
              {loading ? "Creating account..." : "Create Account"}
            </button>
          </form>

          {/* Sign In Link */}
          <div style={{ textAlign: "center", marginTop: 20 }}>
            <span style={{ fontSize: 13, color: T.textLight }}>Already have an account? </span>
            <button onClick={onLoginClick} style={{
              background: "none", fontSize: 13, fontWeight: 600, color: T.accent,
              padding: 0, transition: "color 0.2s",
            }}
              onMouseEnter={e => { e.target.style.color = T.accentDark; }}
              onMouseLeave={e => { e.target.style.color = T.accent; }}
            >Sign in</button>
          </div>
        </Card>

        {/* Back Link */}
        <div style={{ textAlign: "center", marginTop: 24 }}>
          <button onClick={onBack} style={{
            background: "none", color: T.textLight, fontSize: 13, fontWeight: 500,
            padding: "6px 12px", borderRadius: 6, transition: "color 0.2s",
          }}
            onMouseEnter={e => { e.target.style.color = T.accent; }}
            onMouseLeave={e => { e.target.style.color = T.textLight; }}
          >← Back to home</button>
        </div>

        {/* Platform badges */}
        <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 20, flexWrap: "wrap" }}>
          {["Shopify", "TikTok", "Shopee", "Lazada", "Amazon"].map(p => (
            <span key={p} style={{
              padding: "4px 12px", borderRadius: 20, fontSize: 11, fontWeight: 500,
              background: "rgba(99,102,241,0.08)", color: T.textMid,
            }}>{p}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════ */
/*  MAIN APP                                                                */
/* ══════════════════════════════════════════════════════════════════════════ */
export default function NexaApp() {
  const [page, setPage] = useState("landing");

  if (page === "signup") {
    return <SignUpPage onBack={() => setPage("landing")} onLoginClick={() => setPage("login")} />;
  }

  if (page === "login") {
    return <LoginPage onBack={() => setPage("landing")} onSignUpClick={() => setPage("signup")} />;
  }

  return <LandingPage onLoginClick={() => setPage("login")} onSignUpClick={() => setPage("signup")} />;
}
