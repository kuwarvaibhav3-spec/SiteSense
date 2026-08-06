import React from "react";
import { useNavigate } from "react-router-dom";
import { Terminal, Shield, Cpu, ArrowRight, Layers, Sparkles } from "lucide-react";

/**
 *  SiteSense Master Luxury Landing Entrance Portal
 * Designed with high-contrast obsidian backdrops and subtle linear purple flows.
 */
export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div style={{ 
      backgroundColor: "#030712", 
      color: "#f3f4f6", 
      minHeight: "100vh", 
      fontFamily: "Inter, system-ui, -apple-system, sans-serif", 
      display: "flex", 
      flexDirection: "column", 
      alignItems: "center", 
      justifyContent: "center", 
      padding: "40px 20px",
      backgroundImage: "radial-gradient(circle at 50% 30%, rgba(168, 85, 247, 0.06), transparent 60%)"
    }}>
      
      {/* 📡 OpenAI Style Top Micro Badge */}
      <div style={{ 
        display: "flex", 
        alignItems: "center", 
        gap: "8px", 
        marginBottom: "28px", 
        border: "1px solid rgba(255, 255, 255, 0.05)", 
        padding: "6px 14px", 
        borderRadius: "20px", 
        backgroundColor: "rgba(255, 255, 255, 0.02)",
        backdropFilter: "blur(8px)"
      }}>
        <Sparkles style={{ color: "#a855f7", width: "12px", height: "12px" }} />
        <span style={{ fontSize: "11px", fontFamily: "monospace", fontWeight: "600", letterSpacing: "1px", color: "#a855f7" }}>
          SITESENSE v1.0 ENTERPRISE PLATFORM ONLINE
        </span>
      </div>

      {/*  Linear Style Title Cluster */}
      <h1 style={{ 
        fontSize: "54px", 
        fontWeight: "800", 
        color: "#ffffff", 
        textAlign: "center", 
        margin: "0 0 16px 0", 
        letterSpacing: "-0.03em",
        lineHeight: "1.1"
      }}>
        Transform Design Mockups Into <br />
        <span style={{ 
          background: "linear-gradient(to right, #b4befe, #cba6f7)", 
          WebkitBackgroundClip: "text", 
          WebkitTextFillColor: "transparent" 
        }}>Production-Grade Code</span> Instantly
      </h1>
      
      <p style={{ 
        fontSize: "15px", 
        color: "#9ca3af", 
        textAlign: "center", 
        maxWidth: "560px", 
        margin: "0 0 44px 0", 
        lineHeight: "1.6" 
      }}>
        An automated developer workspace powered by a custom-trained YOLOv8 computer vision matrix layer. Neural layout segmentation running fully within local hardware loops.
      </p>

      {/*  VERCEL STYLE LUXURY LAUNCH BUTTON */}
      <button
        onClick={() => navigate("/dashboard")}
        style={{ 
          display: "flex", 
          alignItems: "center", 
          gap: "10px", 
          backgroundColor: "#ffffff", 
          color: "#030712", 
          border: "none", 
          borderRadius: "8px", 
          padding: "14px 28px", 
          fontSize: "14px", 
          fontWeight: "600", 
          cursor: "pointer", 
          boxShadow: "0 0 30px rgba(168, 85, 247, 0.15)",
          transition: "all 0.2s ease"
        }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = "0 0 40px rgba(168, 85, 247, 0.25)"; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 0 30px rgba(168, 85, 247, 0.15)"; }}
      >
        Open Workspace Console
        <ArrowRight style={{ width: "16px", height: "16px", color: "#030712" }} />
      </button>

      {/*  RAYCAST STYLE FEATURES GRID */}
      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "1fr 1fr 1fr", 
        gap: "24px", 
        maxWidth: "960px", 
        width: "100%", 
        marginTop: "80px" 
      }}>
        
        {/* Card 1 */}
        <div style={{ backgroundColor: "rgba(11, 15, 26, 0.3)", border: "1px solid rgba(255, 255, 255, 0.04)", padding: "24px", borderRadius: "12px", backdropFilter: "blur(12px)" }}>
          <Cpu style={{ color: "#a855f7", width: "18px", height: "18px", marginBottom: "12px" }} />
          <h3 style={{ fontSize: "15px", fontWeight: "600", color: "#ffffff", margin: "0 0 8px 0" }}>Local Vision Inference</h3>
          <p style={{ fontSize: "13px", color: "#9ca3af", margin: 0, lineHeight: "1.5" }}>Uses a fine-tuned model neural grid to resolve layout bounding matrices seamlessly without external API tokens.</p>
        </div>

        {/* Card 2 */}
        <div style={{ backgroundColor: "rgba(11, 15, 26, 0.3)", border: "1px solid rgba(255, 255, 255, 0.04)", padding: "24px", borderRadius: "12px", backdropFilter: "blur(12px)" }}>
          <Shield style={{ color: "#a855f7", width: "18px", height: "18px", marginBottom: "12px" }} />
          <h3 style={{ fontSize: "15px", fontWeight: "600", color: "#ffffff", margin: "0 0 8px 0" }}>Heuristic UI Auditing</h3>
          <p style={{ fontSize: "13px", color: "#9ca3af", margin: 0, lineHeight: "1.5" }}>Automatically scans element dimensions and logs interactive accessibility parameters directly on active grid layers.</p>
        </div>

        {/* Card 3 */}
        <div style={{ backgroundColor: "rgba(11, 15, 26, 0.3)", border: "1px solid rgba(255, 255, 255, 0.04)", padding: "24px", borderRadius: "12px", backdropFilter: "blur(12px)" }}>
          <Terminal style={{ color: "#a855f7", width: "18px", height: "18px", marginBottom: "12px" }} />
          <h3 style={{ fontSize: "15px", fontWeight: "600", color: "#ffffff", margin: "0 0 8px 0" }}>Multi-Fidelity Compiler</h3>
          <p style={{ fontSize: "13px", color: "#9ca3af", margin: 0, lineHeight: "1.5" }}>Compiles target UI blocks straight into atomized Tailwind code matrices, structural elements, or standalone views.</p>
        </div>

      </div>

    </div>
  );
}
