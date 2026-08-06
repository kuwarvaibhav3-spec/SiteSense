import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Eye, Shield, Cpu, Code2, Sparkles, CheckCircle, Zap, ShieldCheck, User, LogOut } from "lucide-react";
import AuthModal from "../components/AuthModal";

export default function HomeLanding() {
  const navigate = useNavigate();
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState("signin");
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = sessionStorage.getItem("sitesense_user") || localStorage.getItem("sitesense_user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        // ignore
      }
    }
  }, []);

  const handleOpenAuth = (mode) => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const handleGetStarted = () => {
    if (user) {
      navigate("/dashboard");
    } else {
      handleOpenAuth("signin");
    }
  };

  const handleAuthSuccess = (userData) => {
    setUser(userData);
    navigate("/dashboard");
  };

  const handleLogout = () => {
    sessionStorage.clear();
    localStorage.clear();
    setUser(null);
  };

  const features = [
    {
      icon: Eye,
      title: "YOLOv8 Detection Engine",
      description: "Fine-tuned computer vision model trained on tens of thousands of wireframe elements to identify layout boundaries instantly."
    },
    {
      icon: Cpu,
      title: "Vision Transformer Classification",
      description: "Deep learning patch attention matrices categorize layout structures into administrative, e-commerce, or SaaS interfaces."
    },
    {
      icon: Code2,
      title: "Clean React/Tailwind Code Gen",
      description: "Convert recognized bounding box elements directly into responsive, production-ready Tailwind CSS and React component code."
    },
    {
      icon: ShieldCheck,
      title: "Automated Heuristic UX Audit",
      description: "Evaluate WCAG 2.1 compliance, contrast ratios, and touch target accessibility for every scanned component."
    }
  ];

  return (
    <div style={{ backgroundColor: "#03040a", color: "#ffffff", minHeight: "100vh", fontFamily: "'Outfit', 'Inter', sans-serif", overflowX: "hidden" }}>
      {/* Background ambient lighting */}
      <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: "1200px", height: "500px", background: "radial-gradient(circle at 50% 0%, rgba(168, 85, 247, 0.15) 0%, rgba(37, 99, 235, 0.08) 50%, transparent 80%)", pointerEvents: "none", zIndex: 0 }} />

      {/* Navigation Header */}
      <header style={{ 
        maxWidth: "1300px", 
        margin: "0 auto", 
        padding: "24px 32px", 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center", 
        position: "sticky", 
        top: 0, 
        zIndex: 100 
      }}>
        
        {/* Left Side: Brand Logo (Rounded Form) */}
        <div style={{ display: "flex", alignItems: "center", gap: "14px", cursor: "default" }}>
          <img
            src="/sitesense_logo.png"
            alt="SiteSense Logo"
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "50%",
              objectFit: "cover",
              border: "2px solid rgba(168, 85, 247, 0.4)",
              boxShadow: "0 0 20px rgba(168,85,247,0.4)"
            }}
          />
          <span style={{ fontSize: "24px", fontWeight: "900", letterSpacing: "0.5px", color: "#ffffff" }}>
            SiteSense
          </span>
        </div>

        {/* Right Side: Auth & Welcome Username Display */}
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", background: "rgba(168, 85, 247, 0.12)", border: "1px solid rgba(168, 85, 247, 0.25)", padding: "8px 18px", borderRadius: "24px" }}>
            <User style={{ width: "16px", height: "16px", color: "#c084fc" }} />
            <span style={{ fontSize: "14px", fontWeight: "700", color: "#ffffff" }}>
              Welcome {user ? user.name : "Guest"}
            </span>
          </div>

          {user ? (
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <button 
                onClick={handleLogout}
                title="Log Out"
                style={{ 
                  background: "rgba(239, 68, 68, 0.1)", 
                  border: "1px solid rgba(239, 68, 68, 0.3)", 
                  color: "#ef4444", 
                  padding: "10px 20px", 
                  borderRadius: "12px", 
                  fontSize: "14px", 
                  fontWeight: "700", 
                  cursor: "pointer", 
                  display: "flex", 
                  alignItems: "center", 
                  gap: "8px",
                  transition: "all 0.2s ease" 
                }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "rgba(239, 68, 68, 0.2)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "rgba(239, 68, 68, 0.1)"; }}
              >
                <LogOut style={{ width: "16px", height: "16px" }} />
                Log Out
              </button>
            </div>
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <button 
                onClick={() => handleOpenAuth("signin")}
                style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.15)", color: "#ffffff", padding: "10px 22px", borderRadius: "12px", fontSize: "14px", fontWeight: "700", cursor: "pointer", transition: "all 0.2s ease" }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#ffffff"; e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.05)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"; e.currentTarget.style.backgroundColor = "transparent"; }}
              >
                Sign In
              </button>
              <button 
                onClick={() => handleOpenAuth("signup")}
                style={{ background: "linear-gradient(135deg, #2563eb, #a855f7)", border: "none", color: "#ffffff", padding: "10px 22px", borderRadius: "12px", fontSize: "14px", fontWeight: "800", cursor: "pointer", boxShadow: "0 4px 20px rgba(168,85,247,0.35)", transition: "all 0.2s ease" }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = "0 6px 25px rgba(168,85,247,0.5)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(168,85,247,0.35)"; }}
              >
                Sign Up
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <main style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 24px 100px 24px", textAlign: "center", position: "relative", zIndex: 1 }}>
        <h1 style={{ fontSize: "56px", fontWeight: "900", lineHeight: "1.15", letterSpacing: "-1.5px", margin: "0 0 24px 0", background: "linear-gradient(to right, #ffffff, #d8b4fe, #93c5fd)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          Transform UI Mockups &amp; Screenshots into Clean React Code
        </h1>

        <p style={{ fontSize: "18px", color: "#9ca3af", maxWidth: "720px", margin: "0 auto 40px auto", lineHeight: "1.6" }}>
          SiteSense uses fine-tuned YOLOv8 bounding box detection and Vision Transformer classification to scan design mockups, analyze UX heuristics, and output responsive Tailwind React components.
        </p>

        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
          <button 
            onClick={handleGetStarted}
            style={{ display: "flex", alignItems: "center", gap: "10px", background: "linear-gradient(135deg, #2563eb, #a855f7)", border: "none", color: "#ffffff", padding: "16px 36px", borderRadius: "14px", fontSize: "16px", fontWeight: "800", cursor: "pointer", boxShadow: "0 6px 30px rgba(168,85,247,0.4)", transition: "all 0.2s ease" }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 10px 40px rgba(168,85,247,0.6)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 6px 30px rgba(168,85,247,0.4)"; }}
          >
            Get Started <ArrowRight style={{ width: "20px", height: "20px" }} />
          </button>
        </div>

        {/* Feature Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "24px", marginTop: "100px", textAlign: "left" }}>
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div key={idx} style={{ background: "rgba(11, 15, 25, 0.6)", border: "1px solid rgba(168, 85, 247, 0.15)", borderRadius: "20px", padding: "28px", transition: "all 0.2s ease" }}>
                <div style={{ width: "48px", height: "48px", borderRadius: "14px", background: "rgba(168, 85, 247, 0.12)", border: "1px solid rgba(168, 85, 247, 0.25)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px" }}>
                  <Icon style={{ width: "24px", height: "24px", color: "#c084fc" }} />
                </div>
                <h3 style={{ fontSize: "18px", fontWeight: "800", marginBottom: "10px", color: "#ffffff" }}>{feat.title}</h3>
                <p style={{ fontSize: "14px", color: "#9ca3af", lineHeight: "1.6", margin: 0 }}>{feat.description}</p>
              </div>
            );
          })}
        </div>
      </main>

      {/* Auth Modal */}
      <AuthModal 
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authMode}
        onSuccess={handleAuthSuccess}
      />
    </div>
  );
}
