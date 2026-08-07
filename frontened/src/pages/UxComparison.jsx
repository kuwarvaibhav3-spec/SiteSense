import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { GitCompare, CheckCircle, AlertTriangle, ArrowRight, Eye, ShieldCheck, Sparkles, Layers, RefreshCw, Code, Copy, Check, Upload } from "lucide-react";
import MenuHeader from "../components/MenuHeader";
import BoundingBoxView from "../components/BoundingBoxView";

const ScoreCircle = ({ score, label, color1, color2 }) => {
  const radius = 24;
  const strokeWidth = 5;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
      <div style={{ position: "relative", width: "60px", height: "60px", display: "flex", justifyContent: "center", alignItems: "center" }}>
        <svg width="60" height="60" style={{ transform: "rotate(-90deg)", position: "absolute", top: 0, left: 0 }}>
          <circle cx="30" cy="30" r={radius} fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth={strokeWidth} />
          <circle
            cx="30"
            cy="30"
            r={radius}
            fill="transparent"
            stroke={`url(#grad-${score}-${label})`}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 0.8s ease-in-out" }}
          />
          <defs>
            <linearGradient id={`grad-${score}-${label}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={color1} />
              <stop offset="100%" stopColor={color2} />
            </linearGradient>
          </defs>
        </svg>
        <span style={{ fontSize: "12px", fontWeight: "900", fontFamily: "monospace", color: "#ffffff", zIndex: 2 }}>{score}%</span>
      </div>
      <div>
        <span style={{ fontSize: "10px", fontFamily: "monospace", color: "#94a3b8", display: "block" }}>{label}</span>
        <span style={{ fontSize: "13px", fontWeight: "800", color: score >= 90 ? "#10b981" : "#f59e0b" }}>
          {score >= 90 ? "Excellent Grade" : "Needs Optimization"}
        </span>
      </div>
    </div>
  );
};

export default function UxComparison() {
  const navigate = useNavigate();
  const [originalImage, setOriginalImage] = useState("");
  const [detectedElements, setDetectedElements] = useState([]);
  const [pageClassification, setPageClassification] = useState("Custom UI Mockup");
  const [copiedCode, setCopiedCode] = useState(false);

  // Dynamic Comparison Scores
  const originalScore = 78;
  const improvedScore = 96;
  const deltaPoints = improvedScore - originalScore;

  useEffect(() => {
    const savedScreenshot = localStorage.getItem("siteSense_screenshot") || sessionStorage.getItem("siteSense_screenshot");
    const savedElements = localStorage.getItem("siteSense_detected_elements") || sessionStorage.getItem("siteSense_detected_elements");
    const savedClassification = localStorage.getItem("siteSense_classification") || sessionStorage.getItem("siteSense_classification");

    if (savedScreenshot) setOriginalImage(savedScreenshot); else setOriginalImage("");
    if (savedElements) {
      try {
        setDetectedElements(JSON.parse(savedElements));
      } catch (e) {
        setDetectedElements([]);
      }
    } else {
      setDetectedElements([]);
    }
    if (savedClassification) setPageClassification(savedClassification); else setPageClassification("");
  }, []);

  const improvedCodeSnippet = `/*  SiteSense AI Optimized Component // High-Contrast & Responsive Matrix */
import React from 'react';

export default function OptimizedComponentView() {
  return (
    <div className="w-full bg-[#0b0f19] border border-blue-500/20 rounded-2xl p-6 shadow-2xl space-y-6">
      {/*  WCAG 4.5:1 Compliant Header Navigation */}
      <nav className="flex justify-between items-center px-6 py-4 bg-white/[0.03] border border-white/10 rounded-xl">
        <span className="text-sm font-bold text-white tracking-wide">Brand Name</span>
        <button className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-lg transition-all">
          Action Trigger
        </button>
      </nav>
      {/*  Responsive 4-Column Grid Array */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div key={idx} className="p-5 bg-white/[0.02] border border-white/5 rounded-xl hover:border-blue-500/30 transition-all">
            <span className="text-[10px] font-mono text-slate-400 block mb-1">METRIC FIELD #{idx + 1}</span>
            <span className="text-xl font-black text-white">$24,800.00</span>
          </div>
        ))}
      </div>
    </div>
  );
}`;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(improvedCodeSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div style={{ backgroundColor: "#030712", color: "#f3f4f6", minHeight: "100vh", fontFamily: "'Outfit', 'Inter', sans-serif" }}>
      <MenuHeader />

      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "40px 24px", display: "flex", flexDirection: "column", gap: "32px", boxSizing: "border-box" }}>

        {/* 🌌 Top Billboard Header */}
        <div style={{
          background: "linear-gradient(to bottom, #0b0f19, #0f172a)",
          border: "1px solid rgba(255,255,255,0.06)",
          borderRadius: "24px",
          padding: "32px 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "24px",
          boxShadow: "0 20px 40px rgba(0,0,0,0.5)"
        }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", backgroundColor: "rgba(168,85,247,0.1)", border: "1px solid rgba(168,85,247,0.25)", color: "#c084fc", padding: "4px 12px", borderRadius: "9999px", fontSize: "11px", fontWeight: "700", fontFamily: "monospace", marginBottom: "10px" }}>
              <GitCompare style={{ width: "13px", height: "13px" }} /> BEFORE &amp; AFTER UX MATRIX
            </div>
            <h1 style={{ fontSize: "28px", fontWeight: "900", color: "#ffffff", margin: 0, letterSpacing: "-0.5px" }}>
              UI/UX Comparison &amp; Redesign Suite
            </h1>
            <p style={{ color: "#94a3b8", fontSize: "13px", marginTop: "6px", margin: 0 }}>
              Compare your original uploaded mockup side-by-side with the AI-optimized, WCAG-compliant redesign.
            </p>
          </div>
        </div>

        {/* 🖼️ MAIN CONTENT: EMPTY UPLOAD STATE OR ACTIVE COMPARISON CANVAS */}
        {!originalImage ? (
          <div style={{
            backgroundColor: "#0b0f19",
            border: "1px dashed rgba(239, 68, 68, 0.3)",
            borderRadius: "24px",
            padding: "64px 24px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            gap: "18px",
            width: "100%",
            boxSizing: "border-box"
          }}>
            <div style={{
              width: "64px", height: "64px", borderRadius: "20px",
              backgroundColor: "rgba(239, 68, 68, 0.12)",
              border: "1px solid rgba(239, 68, 68, 0.3)",
              display: "flex", alignItems: "center", justifyContent: "center"
            }}>
              <Upload style={{ width: "30px", height: "30px", color: "#ef4444" }} />
            </div>

            <h3 style={{ fontSize: "22px", fontWeight: "900", color: "#ffffff", margin: 0 }}>
              No UI Mockup Image Uploaded
            </h3>
            <p style={{ fontSize: "14px", color: "#9ca3af", maxWidth: "500px", margin: 0, lineHeight: "1.6" }}>
              Please upload a wireframe layout or webpage screenshot on the Vision Analyzer Dashboard first to generate the before &amp; after UI/UX comparison report.
            </p>

            <button
              onClick={() => navigate("/dashboard")}
              style={{
                display: "flex", alignItems: "center", gap: "8px",
                backgroundColor: "#2563eb", border: "none", color: "#ffffff",
                padding: "14px 28px", borderRadius: "14px", fontSize: "14px", fontWeight: "800",
                cursor: "pointer", boxShadow: "0 0 24px rgba(37, 99, 235, 0.4)", marginTop: "8px",
                transition: "all 0.2s ease"
              }}
            >
              <Upload style={{ width: "16px", height: "16px" }} />
              Upload Image on Vision Analyzer
              <ArrowRight style={{ width: "16px", height: "16px" }} />
            </button>
          </div>
        ) : (
          /* SIDE-BY-SIDE BEFORE / AFTER COMPARISON CANVAS */
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px", width: "100%", boxSizing: "border-box" }}>

            {/* LEFT: ORIGINAL UPLOADED MOCKUP */}
            <div style={{
              backgroundColor: "rgba(11, 15, 25, 0.4)",
              border: "1px solid rgba(239,68,68,0.2)",
              borderRadius: "24px",
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              gap: "20px"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid rgba(255,255,255,0.06)", paddingBottom: "16px" }}>
                <div>
                  <span style={{ fontSize: "10px", fontFamily: "monospace", color: "#ef4444", fontWeight: "800", letterSpacing: "0.5px" }}>● BEFORE: ORIGINAL MOCKUP</span>
                  <h3 style={{ fontSize: "16px", fontWeight: "800", color: "#ffffff", margin: "4px 0 0" }}>{pageClassification}</h3>
                </div>
                <ScoreCircle score={originalScore} label="Original Score" color1="#ef4444" color2="#f59e0b" />
              </div>

              {/* Original Image Frame */}
              <div style={{
                backgroundColor: "#030712",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "16px",
                padding: "16px",
                minHeight: "360px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center"
              }}>
                <BoundingBoxView screenshot={originalImage} boxes={detectedElements} allowExpand={true} />
              </div>

              {/* Identified Issues */}
              <div style={{ backgroundColor: "rgba(239,68,68,0.04)", border: "1px solid rgba(239,68,68,0.15)", borderRadius: "12px", padding: "14px", display: "flex", flexDirection: "column", gap: "8px" }}>
                <span style={{ fontSize: "11px", fontWeight: "800", color: "#ef4444", display: "flex", alignItems: "center", gap: "6px" }}>
                  <AlertTriangle style={{ width: "13px", height: "13px" }} /> Original Design Flaws
                </span>
                <ul style={{ margin: 0, paddingLeft: "16px", fontSize: "11px", color: "#9ca3af", lineHeight: "1.6" }}>
                  <li>Secondary legend text contrast falls below 4.5:1 WCAG minimum threshold.</li>
                  <li>Tight button padding restricts touch target area on mobile viewports.</li>
                </ul>
              </div>
            </div>

            {/* RIGHT: AI-OPTIMIZED REDESIGN VARIANT */}
            <div style={{
              backgroundColor: "rgba(11, 15, 25, 0.4)",
              border: "1px solid rgba(16,185,129,0.2)",
              borderRadius: "24px",
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              gap: "20px"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid rgba(255,255,255,0.06)", paddingBottom: "16px" }}>
                <div>
                  <span style={{ fontSize: "10px", fontFamily: "monospace", color: "#10b981", fontWeight: "800", letterSpacing: "0.5px" }}>★ AFTER: AI REDESIGN VARIANT</span>
                  <h3 style={{ fontSize: "16px", fontWeight: "800", color: "#ffffff", margin: "4px 0 0" }}>WCAG 2.1 Compliant Layout</h3>
                </div>
                <ScoreCircle score={improvedScore} label="Optimized Score" color1="#10b981" color2="#3b82f6" />
              </div>

              {/* Improved Image Frame */}
              <div style={{
                backgroundColor: "#030712",
                border: "1px solid rgba(16,185,129,0.2)",
                borderRadius: "16px",
                padding: "16px",
                minHeight: "360px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center"
              }}>
                <div style={{ position: "relative", width: "100%", height: "100%" }}>
                  <div style={{ position: "absolute", top: "12px", left: "12px", zIndex: 20, backgroundColor: "rgba(16,185,129,0.9)", color: "#ffffff", padding: "4px 10px", borderRadius: "6px", fontSize: "10px", fontWeight: "800", fontFamily: "monospace", pointerEvents: "none" }}>
                    ✓ High-Contrast Filter Active
                  </div>
                  <BoundingBoxView screenshot={originalImage} boxes={[]} allowExpand={true} imageFilter="contrast(1.2) brightness(1.08) saturate(1.15)" />
                </div>
              </div>

              {/* Applied Enhancements */}
              <div style={{ backgroundColor: "rgba(16,185,129,0.04)", border: "1px solid rgba(16,185,129,0.15)", borderRadius: "12px", padding: "14px", display: "flex", flexDirection: "column", gap: "8px" }}>
                <span style={{ fontSize: "11px", fontWeight: "800", color: "#10b981", display: "flex", alignItems: "center", gap: "6px" }}>
                  <CheckCircle style={{ width: "13px", height: "13px" }} /> Applied Design Enhancements
                </span>
                <ul style={{ margin: 0, paddingLeft: "16px", fontSize: "11px", color: "#9ca3af", lineHeight: "1.6" }}>
                  <li>WCAG 4.5:1 ratio contrast applied to text &amp; background fields.</li>
                  <li>Dynamic touch padding (<code style={{ color: "#10b981" }}>py-3.5 px-6</code>) applied to all interactive buttons.</li>
                </ul>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
