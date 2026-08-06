import React, { useState } from "react";
import { Code2, Monitor, Tablet, Smartphone, Copy, Check, Download, Globe, ExternalLink } from "lucide-react";
import MenuHeader from "../components/MenuHeader";

export default function CodeGen() {
  const [activeSubTab, setActiveSubTab] = useState("preview");
  const [viewportMode, setViewportMode] = useState("desktop");
  const [isCopied, setIsCopied] = useState(false);

  const generatedSourceCodeStr = `import React from 'react';
import { Search, Bell, TrendingUp, Users, Percent, DollarSign } from 'lucide-react';

export default function SiteSenseDashboardVariant() {
  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 p-6 font-sans">
      <nav className="flex justify-between items-center px-6 py-3.5 bg-[#0b0f19] border border-white/5 rounded-2xl mb-6 shadow-xl">
        <span className="font-mono text-xs text-blue-500 font-bold tracking-wider">SaaS Analytics Dashboard</span>
        <div className="flex gap-4 text-xs text-slate-400">
          <span>Dashboard</span><span>Analytics</span><span>Settings</span>
          <button className="bg-blue-600 text-white px-4 py-1.5 rounded-lg text-[11px] font-bold">Action CTA</button>
        </div>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-[#0b0f19] border border-white/5 rounded-2xl p-5">
          <span className="text-[10px] text-blue-500 font-mono font-bold block mb-2">CARD (Conf: 96%)</span>
          <p className="text-xs text-slate-400">4-column grid displaying metrics: Revenue ($48.2k), Active Users (12.4k).</p>
        </div>
      </div>
    </div>
  );
};`;

  const handleCopyAction = () => {
    navigator.clipboard.writeText(generatedSourceCodeStr);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };
  return (
    <div style={{ backgroundColor: "#030712", color: "#f3f4f6", minHeight: "100vh", fontFamily: "Inter, sans-serif", width: "100%" }}>
      <MenuHeader />

      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "40px 24px", display: "flex", flexDirection: "column", gap: "24px", boxSizing: "border-box" }}>

        {/* TOP HUB */}
        <div style={{ backgroundColor: "#0b0f19", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "16px", padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h2 style={{ fontSize: "18px", fontWeight: "900", color: "#ffffff", margin: "0 0 4px 0", display: "flex", alignItems: "center", gap: "8px" }}>
              <Code2 style={{ width: "18px", height: "18px", color: "#10b981" }} /> Code Generator Sandbox Workspace
            </h2>
            <p style={{ color: "#6b7280", fontSize: "12px", margin: 0 }}>Production React 19 functional code synthesized from YOLOv8 components tree alignment metrics bounds.</p>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <button onClick={handleCopyAction} style={{ backgroundColor: isCopied ? "rgba(16,185,129,0.15)" : "#10b981", border: "none", color: isCopied ? "#10b981" : "#030712", padding: "8px 16px", borderRadius: "8px", fontSize: "11px", fontWeight: "800", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
              {isCopied ? "✓ Copied" : "Copy Code"}
            </button>
          </div>
        </div>

        {/* CONTROLS ROW */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid rgba(255,255,255,0.04)", paddingBottom: "10px" }}>
          <div style={{ display: "flex", gap: "6px" }}>
            <button onClick={() => setActiveSubTab("preview")} style={{ backgroundColor: activeSubTab === "preview" ? "#2563eb" : "transparent", color: "#ffffff", border: "none", padding: "6px 12px", borderRadius: "6px", fontSize: "12px", cursor: "pointer" }}>👁 Live Preview</button>
            <button onClick={() => setActiveSubTab("code")} style={{ backgroundColor: activeSubTab === "code" ? "#2563eb" : "transparent", color: "#ffffff", border: "none", padding: "6px 12px", borderRadius: "6px", fontSize: "12px", cursor: "pointer" }}>&lt;/&gt; Code View</button>
            <button onClick={() => setActiveSubTab("hierarchy")} style={{ backgroundColor: activeSubTab === "hierarchy" ? "#2563eb" : "transparent", color: "#ffffff", border: "none", padding: "6px 12px", borderRadius: "6px", fontSize: "12px", cursor: "pointer" }}>🪵 Tree Map</button>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ display: "flex", gap: "6px" }}>
              <Monitor onClick={() => setViewportMode("desktop")} style={{ width: "14px", height: "14px", color: viewportMode === "desktop" ? "#2563eb" : "#4b5563", cursor: "pointer" }} />
              <Tablet onClick={() => setViewportMode("tablet")} style={{ width: "14px", height: "14px", color: viewportMode === "tablet" ? "#2563eb" : "#4b5563", cursor: "pointer" }} />
              <Smartphone onClick={() => setViewportMode("mobile")} style={{ width: "14px", height: "14px", color: viewportMode === "mobile" ? "#2563eb" : "#4b5563", cursor: "pointer" }} />
            </div>
            <span style={{ fontSize: "10px", fontFamily: "monospace", color: "#6b7280" }}>{viewportMode.toUpperCase()}</span>
          </div>
        </div>

        {/* WORKSPACE PREVIEW IFRAME */}
        <div style={{ backgroundColor: "rgba(11,15,25,0.4)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "16px", padding: "24px", minHeight: "400px", display: "flex", justifyContent: "center", alignItems: "center" }}>
          <div style={{ width: viewportMode === "desktop" ? "100%" : viewportMode === "tablet" ? "700px" : "360px", transition: "all 0.2s ease", backgroundColor: "#030712", padding: "20px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.04)" }}>

            {activeSubTab === "preview" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <div style={{ backgroundColor: "#0b0f19", padding: "12px 20px", borderRadius: "8px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "12px", fontWeight: "bold" }}>SaaS Analytics Dashboard</span>
                  <span style={{ fontSize: "10px", backgroundColor: "#2563eb", padding: "2px 8px", borderRadius: "4px" }}>Action CTA</span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: viewportMode === "mobile" ? "1fr" : "1fr 1fr", gap: "12px" }}>
                  <div style={{ backgroundColor: "#0b0f19", padding: "14px", borderRadius: "10px" }}>
                    <span style={{ fontSize: "9px", color: "#3b82f6" }}>CARD (96%)</span>
                    <p style={{ fontSize: "11px", color: "#9ca3af", margin: "4px 0 0 0" }}>4-column grid displaying key metrics: Revenue ($48.2k), Active Users (12.4k).</p>
                  </div>
                  <div style={{ backgroundColor: "#0b0f19", padding: "14px", borderRadius: "10px" }}>
                    <span style={{ fontSize: "9px", color: "#f97316" }}>CARD (94%)</span>
                    <p style={{ fontSize: "11px", color: "#9ca3af", margin: "4px 0 0 0" }}>Interactive line graph visualizing monthly revenue growth vs target curves.</p>
                  </div>
                </div>
              </div>
            )}

            {activeSubTab === "code" && (
              <pre style={{ margin: 0, padding: "12px", fontFamily: "monospace", fontSize: "11px", color: "#60a5fa", overflowX: "auto", whiteSpace: "pre-wrap" }}>
                {generatedSourceCodeStr}
              </pre>
            )}

            {activeSubTab === "hierarchy" && (
              <div style={{ fontFamily: "monospace", fontSize: "11px", color: "#9ca3af", display: "flex", flexDirection: "column", gap: "4px" }}>
                <div style={{ color: "#2563eb" }}>└── DashboardApp (Root)</div>
                <div style={{ paddingLeft: "16px" }}>├── NavigationBar (Navbar 98%)</div>
                <div style={{ paddingLeft: "16px" }}>└── MetricCardsGrid (Card Grid 96%)</div>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}
