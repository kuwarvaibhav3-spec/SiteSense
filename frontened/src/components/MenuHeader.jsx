import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Menu, X, Sparkles, LayoutGrid, Cpu, ShieldCheck, GitCompare, History, Eye, User, LogOut, ArrowLeft, FileArchive } from "lucide-react";

export default function MenuHeader() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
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

  const menuItems = [
    { name: "Vision Analyzer", path: "/dashboard", icon: LayoutGrid },
    { name: "YOLOv8 Detection", path: "/yolov8-detection", icon: Sparkles },
    { name: "Model Pipeline", path: "/pipeline", icon: Cpu },
    { name: "UI/UX Audit", path: "/audit", icon: ShieldCheck },
    { name: "Zip Detection", path: "/zip-detection", icon: FileArchive },
    { name: "UX Comparison", path: "/comparison", icon: GitCompare },
    { name: "History & Database", path: "/history", icon: History }
  ];

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleLogout = () => {
    // Clear user auth session and active audit states, but preserve history records across logins
    sessionStorage.clear();
    const historyBackup = localStorage.getItem("siteSense_local_history");
    localStorage.clear();
    if (historyBackup) {
      localStorage.setItem("siteSense_local_history", historyBackup);
    }
    setUser(null);
    navigate("/");
  };

  const handleGoBack = () => {
    // Vision layer subpages navigate back directly to main Vision Dashboard (/dashboard)
    if (location.pathname !== "/dashboard") {
      navigate("/dashboard");
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <>
      {/*  TOP STICKY HEADER WITH HAMBURGER BUTTON & RIGHT-SIDE BACK BUTTON */}
      <header style={{ 
        backgroundColor: "rgba(10, 6, 20, 0.85)", 
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(168, 85, 247, 0.12)", 
        width: "100%", 
        boxSizing: "border-box", 
        position: "sticky", 
        top: 0, 
        zIndex: 100,
        padding: "14px 32px"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
          
          {/* Left Cluster: Hamburger Icon + Brand Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <button
              onClick={toggleSidebar}
              title="Toggle Menu Sidebar"
              style={{
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(168, 85, 247, 0.2)",
                borderRadius: "10px",
                width: "40px",
                height: "40px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#ffffff",
                cursor: "pointer",
                transition: "all 0.2s ease"
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#a855f7"; e.currentTarget.style.background = "rgba(168, 85, 247, 0.15)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(168, 85, 247, 0.2)"; e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)"; }}
            >
              <Menu style={{ width: "20px", height: "20px" }} />
            </button>

            {/* Brand Logo (Rounded Form) */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "default" }}>
              <img
                src="/sitesense_logo.png"
                alt="SiteSense Logo"
                style={{
                  width: "38px",
                  height: "38px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "1.5px solid rgba(168, 85, 247, 0.4)",
                  boxShadow: "0 0 15px rgba(168,85,247,0.3)"
                }}
              />
              <span style={{ fontSize: "20px", fontWeight: "900", letterSpacing: "0.5px", color: "#ffffff", fontFamily: "'Outfit', 'Inter', sans-serif" }}>
                SiteSense
              </span>
            </div>
          </div>

          {/* Right Cluster: Welcome Username + Back Navigation Button + Logout Button */}
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div style={{ 
              display: "flex", 
              alignItems: "center", 
              gap: "8px", 
              background: "rgba(168, 85, 247, 0.12)", 
              border: "1px solid rgba(168, 85, 247, 0.25)", 
              padding: "8px 18px", 
              borderRadius: "20px" 
            }}>
              <User style={{ width: "15px", height: "15px", color: "#c084fc" }} />
              <span style={{ fontSize: "13px", fontWeight: "700", color: "#ffffff" }}>
                Welcome {user ? user.name : "Guest"}
              </span>
            </div>

            {/*  BACK NAVIGATION BUTTON */}
            <button
              onClick={handleGoBack}
              title="Go Back to Vision Dashboard"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "7px",
                background: "rgba(37, 99, 235, 0.12)",
                border: "1px solid rgba(37, 99, 235, 0.3)",
                borderRadius: "20px",
                padding: "8px 18px",
                color: "#60a5fa",
                fontSize: "13px",
                fontWeight: "700",
                cursor: "pointer",
                transition: "all 0.2s ease",
                fontFamily: "'Outfit', 'Inter', sans-serif"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#3b82f6";
                e.currentTarget.style.background = "rgba(37, 99, 235, 0.25)";
                e.currentTarget.style.color = "#ffffff";
                e.currentTarget.style.boxShadow = "0 0 15px rgba(59, 130, 246, 0.35)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(37, 99, 235, 0.3)";
                e.currentTarget.style.background = "rgba(37, 99, 235, 0.12)";
                e.currentTarget.style.color = "#60a5fa";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <ArrowLeft style={{ width: "15px", height: "15px" }} />
              <span>Back</span>
            </button>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              title="Logout"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "7px",
                background: "rgba(239, 68, 68, 0.08)",
                border: "1px solid rgba(239, 68, 68, 0.25)",
                borderRadius: "20px",
                padding: "8px 18px",
                color: "#f87171",
                fontSize: "13px",
                fontWeight: "700",
                cursor: "pointer",
                transition: "all 0.2s ease",
                fontFamily: "'Outfit', 'Inter', sans-serif"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(239, 68, 68, 0.18)";
                e.currentTarget.style.borderColor = "rgba(239, 68, 68, 0.5)";
                e.currentTarget.style.color = "#ffffff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(239, 68, 68, 0.08)";
                e.currentTarget.style.borderColor = "rgba(239, 68, 68, 0.25)";
                e.currentTarget.style.color = "#f87171";
              }}
            >
              <LogOut style={{ width: "14px", height: "14px" }} />
              Logout
            </button>
          </div>

        </div>
      </header>

      {/*  SIDEBAR NAVIGATION DRAWER */}
      {isSidebarOpen && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(2, 4, 10, 0.75)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          zIndex: 9999,
          animation: "sidebarOverlayFade 0.2s ease-out"
        }} onClick={toggleSidebar}>
          
          <style>{`
            @keyframes sidebarOverlayFade {
              from { opacity: 0; }
              to { opacity: 1; }
            }
            @keyframes sidebarSlideIn {
              from { transform: translateX(-100%); }
              to { transform: translateX(0); }
            }
            .sidebar-item {
              display: flex;
              align-items: center;
              gap: 14px;
              width: 100%;
              padding: 14px 18px;
              border-radius: 12px;
              border: 1px solid transparent;
              background: transparent;
              color: #9ca3af;
              font-size: 14px;
              font-weight: 700;
              cursor: pointer;
              transition: all 0.2s ease;
              text-align: left;
              box-sizing: border-box;
              font-family: "'Outfit', 'Inter', sans-serif";
            }
            .sidebar-item:hover {
              background: rgba(255, 255, 255, 0.04);
              color: #ffffff;
              border-color: rgba(255, 255, 255, 0.06);
            }
            .sidebar-item.active {
              background: linear-gradient(135deg, rgba(37, 99, 235, 0.2) 0%, rgba(168, 85, 247, 0.2) 100%);
              border: 1px solid rgba(168, 85, 247, 0.35);
              color: #ffffff;
              box-shadow: 0 4px 20px rgba(168, 85, 247, 0.15);
            }
          `}</style>

          <div style={{
            width: "300px",
            height: "100%",
            backgroundColor: "#0b0f19",
            borderRight: "1px solid rgba(168, 85, 247, 0.2)",
            padding: "24px",
            display: "flex",
            flexDirection: "column",
            boxShadow: "10px 0 40px rgba(0, 0, 0, 0.8)",
            animation: "sidebarSlideIn 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
            boxSizing: "border-box"
          }} onClick={(e) => e.stopPropagation()}>

            {/* Sidebar Top: Logo + Close Button */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px", paddingBottom: "16px", borderBottom: "1px solid rgba(255, 255, 255, 0.08)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <img
                  src="/sitesense_logo.png"
                  alt="SiteSense Logo"
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    objectFit: "cover",
                    border: "1.5px solid rgba(168, 85, 247, 0.4)"
                  }}
                />
                <span style={{ fontSize: "18px", fontWeight: "900", color: "#ffffff", fontFamily: "'Outfit', 'Inter', sans-serif" }}>
                  Navigation Menu
                </span>
              </div>

              <button
                onClick={toggleSidebar}
                style={{
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "50%",
                  width: "32px",
                  height: "32px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#9ca3af",
                  cursor: "pointer"
                }}
              >
                <X style={{ width: "16px", height: "16px" }} />
              </button>
            </div>

            {/* Feature Menu List */}
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", flex: 1 }}>
              {menuItems.map((item, idx) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path || (item.path === "/dashboard" && location.pathname === "/");
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      navigate(item.path);
                      setIsSidebarOpen(false);
                    }}
                    className={`sidebar-item ${isActive ? "active" : ""}`}
                  >
                    <Icon style={{ width: "18px", height: "18px", color: isActive ? "#c084fc" : "#9ca3af" }} />
                    {item.name}
                  </button>
                );
              })}
            </div>

            {/* Sidebar Logout Button */}
            <div style={{ paddingTop: "16px", borderTop: "1px solid rgba(255, 255, 255, 0.08)", marginBottom: "16px" }}>
              <button
                onClick={() => {
                  handleLogout();
                  setIsSidebarOpen(false);
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  width: "100%",
                  padding: "14px 18px",
                  borderRadius: "12px",
                  border: "1px solid rgba(239, 68, 68, 0.25)",
                  background: "rgba(239, 68, 68, 0.08)",
                  color: "#f87171",
                  fontSize: "14px",
                  fontWeight: "700",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  fontFamily: "'Outfit', 'Inter', sans-serif"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(239, 68, 68, 0.18)";
                  e.currentTarget.style.borderColor = "rgba(239, 68, 68, 0.5)";
                  e.currentTarget.style.color = "#ffffff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(239, 68, 68, 0.08)";
                  e.currentTarget.style.borderColor = "rgba(239, 68, 68, 0.25)";
                  e.currentTarget.style.color = "#f87171";
                }}
              >
                <LogOut style={{ width: "18px", height: "18px", color: "#f87171" }} />
                Logout
              </button>
            </div>

            {/* Sidebar Footer */}
            <div style={{ textAlign: "center" }}>
              <span style={{ fontSize: "11px", color: "#6b7280", fontFamily: "monospace" }}>
                SiteSense Console
              </span>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
