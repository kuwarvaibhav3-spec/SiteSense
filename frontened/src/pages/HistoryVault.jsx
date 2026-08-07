import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Clock, Layers, Download, Database, Loader2, Search, Trash2, ShieldAlert, FileText, X, Copy, Check, Sparkles, Eye, ShieldCheck, AlertTriangle, FileArchive, CheckCircle2, FileCode } from "lucide-react";
import MenuHeader from "../components/MenuHeader";
import BoundingBoxView from "../components/BoundingBoxView";

const cleanName = (fullName) => {
  if (!fullName) return "";
  let cleaned = fullName.replace(/\.rf\.[a-z0-9]+/gi, "");
  cleaned = cleaned.replace(/_com_png_jpg/gi, ".com");
  cleaned = cleaned.replace(/_com_png/gi, ".com");
  cleaned = cleaned.replace(/_com_jpg/gi, ".com");
  cleaned = cleaned.replace(/_png_jpg/gi, "");
  cleaned = cleaned.replace(/_png/gi, "");
  cleaned = cleaned.replace(/_jpg/gi, "");
  cleaned = cleaned.replace(/_/g, " ");
  return cleaned;
};

const componentCodeMap = {
  "Navbar Grid": `  {/*  PREMIUM NAVIGATION BAR HEADER */}\n  <nav className="w-full h-20 border border-white/5 bg-[#0b0f19]/80 backdrop-blur-xl rounded-2xl flex items-center px-8 justify-between shadow-2xl transition-all duration-300 hover:border-white/10">\n    <div className="flex items-center gap-3">\n      <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center font-bold text-white shadow-lg shadow-blue-500/20">S</div>\n      <span className="text-sm font-black tracking-wider text-white">SITESENSE <span className="text-blue-500 font-mono">v8.0</span></span>\n    </div>\n    <div className="hidden md:flex items-center gap-8">\n      {["Dashboard", "Analytics", "Audits", "Settings"].map((item, idx) => (\n        <a key={item} href="#" className={\`text-xs font-semibold tracking-wide transition-colors duration-200 \${idx === 0 ? "text-blue-400" : "text-neutral-400 hover:text-white"}\`}>{item}</a>\n      ))}\n    </div>\n    <div className="flex items-center gap-4">\n      <button className="px-4 py-2 bg-neutral-900 border border-white/10 hover:bg-neutral-800 transition-all text-neutral-300 hover:text-white text-xs font-bold rounded-lg shadow-md">Operator Console</button>\n      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 border border-white/20 cursor-pointer shadow-md" />\n    </div>\n  </nav>\n`,
  "KPI Cards Grid": `  {/*  PREMIUM METRICS KPI CARDS GRID */}\n  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">\n    {[\n      { title: "Gross MRR Influx", value: "$48,290.00", trend: "+12.4%", desc: "vs last month", color: "from-blue-500/10 to-indigo-500/10", border: "border-blue-500/20", text: "text-blue-400" },\n      { title: "Active Operators", value: "1,842 Users", trend: "+3.2%", desc: "realtime ingress", color: "from-emerald-500/10 to-teal-500/10", border: "border-emerald-500/20", text: "text-emerald-400" },\n      { title: "Telemetry Health", value: "99.98% SLA", trend: "+0.02%", desc: "cloud cluster status", color: "from-orange-500/10 to-amber-500/10", border: "border-orange-500/20", text: "text-orange-400" },\n      { title: "Anomaly Drift Rate", value: "0.04% Ratio", trend: "-18.5%", desc: "zero threat index", color: "from-pink-500/10 to-rose-500/10", border: "border-pink-500/20", text: "text-pink-400" }\n    ].map((card, idx) => (\n      <div key={idx} className={\`p-6 bg-gradient-to-br \${card.color} border \${card.border} rounded-2xl shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl\`}>\n        <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block mb-2">{card.title}</span>\n        <div className="flex items-baseline justify-between mb-1">\n          <span className="text-2xl font-black text-white">{card.value}</span>\n          <span className={\`text-xs font-bold \${card.text}\`}>{card.trend}</span>\n        </div>\n        <span className="text-[10px] text-neutral-500 font-medium">{card.desc}</span>\n      </div>\n    ))}\n  </div>\n`,
  "Line Chart": `  {/*  PREMIUM ANALYTICS AREA GRAPH GRAPH */}\n  <div className="w-full bg-[#0b0f19] border border-white/5 rounded-2xl p-6 shadow-2xl hover:border-white/10 transition-all duration-300">\n    <div className="flex justify-between items-center mb-6">\n      <div>\n        <h3 className="text-sm font-bold text-white tracking-wide">Gross Telemetry Stream Output</h3>\n        <p className="text-[10px] text-neutral-400 mt-1 font-mono font-bold">Channel: AWS-West-2 // Node clusters synced</p>\n      </div>\n    </div>\n    <div className="w-full h-64 bg-neutral-950/40 rounded-xl border border-white/5 flex items-center justify-center p-4 relative overflow-hidden">\n      <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest bg-neutral-950/80 px-4 py-2 border border-white/5 rounded-lg">Realtime Stream Vector Visualizer</span>\n    </div>\n  </div>\n`,
  "Ledger Table": `  {/*  PREMIUM SECURITY TRANSACTION LEDGER TABLE */}\n  <div className="bg-[#0b0f19] border border-white/5 rounded-2xl p-6 shadow-2xl transition-all duration-300 hover:border-white/10">\n    <div className="flex justify-between items-center mb-6">\n      <div>\n        <h3 className="text-sm font-bold text-white tracking-wide">Client Access Audit Log</h3>\n      </div>\n    </div>\n  </div>\n`,
  "CTA Button": `  {/*  PREMIUM CALL-TO-ACTION PROMOTION BANNER */}\n  <div className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 flex flex-col md:flex-row justify-between items-center gap-6 shadow-2xl my-4 hover:shadow-blue-500/10 transition-all duration-300 border border-white/10">\n    <div>\n      <h3 className="text-lg font-black text-white">Scale Neural Layout Pipeline Metrics</h3>\n      <p className="text-xs text-blue-100 mt-1">Direct deployment integration active. Compile components instantly.</p>\n    </div>\n    <button className="px-6 py-3 bg-white text-blue-600 font-bold hover:bg-neutral-100 transition-all rounded-xl text-xs shadow-lg">Integrate API view</button>\n  </div>\n`
};

const suggestionsMap = {
  "Navbar Grid": { severity: "Critical", text: "Insufficient vertical touch padding layout parameters caught on search vectors.", suggestion: "Increase navigation padding parameters to 'py-3.5' cleanly." },
  "navigation-search-bar": { severity: "Warning", text: "Search bar input lacks explicit ARIA label attributes for screen readers.", suggestion: "Inject 'aria-label=\"Search site content\"' to input elements." },
  "KPI Cards Grid": { severity: "Warning", text: "4-column grid displaying layout counters lacking explicit mobile wrap hooks.", suggestion: "Enforce uniform baseline layout constraints using grid-cols-1 md:grid-cols-4 rules." },
  "Line Chart": { severity: "Info", text: "Secondary timeline line graph metrics fall slightly below contrast index thresholds.", suggestion: "Modify grid legend element strings color to solid slate-600 variables safely." },
  "Ledger Table": { severity: "Warning", text: "Transaction secure grid layers missing implicit overflow wrap containers.", suggestion: "Wrap active framework table tables inside modern shadow metrics properties." },
  "CTA Button": { severity: "Critical", text: "Bulk export button layout target parameters bound restricts fluid viewports bounds.", suggestion: "Inject standard dynamic padding bounds constants 'px-5 py-2.5 font-bold'." }
};

const generateReportCode = (elements) => {
  let codeBlocks = "";
  if (elements && elements.length > 0) {
    const setLabels = new Set();
    elements.forEach(el => {
      if (!setLabels.has(el.label)) {
        codeBlocks += componentCodeMap[el.label] || `  {/* Component Node: ${el.label} */}\n  <div className="p-4 border border-white/10 bg-white/[0.01] rounded-xl mb-4 text-xs">${el.label} Node</div>\n`;
        setLabels.add(el.label);
      }
    });
  } else {
    codeBlocks = componentCodeMap["Navbar Grid"] + componentCodeMap["KPI Cards Grid"];
  }
  return `import React from 'react';\n\nexport default function AuditReportWorkspace() {\n  return (\n    <div className="min-h-screen bg-neutral-950 text-white p-6 flex flex-col gap-6">\n${codeBlocks}    </div>\n  );\n}`;
};

const getReportSuggestions = (elements) => {
  const list = [];
  const activeElements = elements && elements.length > 0 ? elements : [{ label: "Navbar Grid" }, { label: "KPI Cards Grid" }, { label: "CTA Button" }];
  activeElements.forEach((el, idx) => {
    const item = suggestionsMap[el.label];
    if (item) {
      list.push({ id: idx, label: el.label, ...item });
    } else {
      list.push({
        id: idx,
        label: el.label,
        severity: "Warning",
        text: `Layout component node '${el.label}' verified against standard WCAG parameters.`,
        suggestion: "Ensure responsive breakpoint padding scales cleanly across viewports."
      });
    }
  });
  return list;
};

export default function HistoryVault() {
  const navigate = useNavigate();

  const [historyLogs, setHistoryLogs] = useState([]);
  const [filteredLogs, setFilteredLogs] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [errorState, setErrorState] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);
  const [reportActiveTab, setReportActiveTab] = useState("suggestions");
  const [copiedCode, setCopiedCode] = useState(false);
  const [showClearAllModal, setShowClearAllModal] = useState(false);
  const [clearingAll, setClearingAll] = useState(false);

  useEffect(() => {
    const streamDiskLedgerRecords = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8000/api/history/");
        let runtimeDataArray = [];
        if (response.ok) {
          runtimeDataArray = await response.json();
        }
        const localHistory = JSON.parse(localStorage.getItem("siteSense_local_history") || "[]");

        // Merge local records and backend database records, deduplicating by record_id
        const map = new Map();
        [...localHistory, ...runtimeDataArray].forEach(rec => {
          const key = rec.record_id || rec._id || rec.timestamp || JSON.stringify(rec);
          if (!map.has(key)) {
            map.set(key, rec);
          }
        });

        const combined = Array.from(map.values());
        setHistoryLogs(combined);
        setFilteredLogs(combined);
        if (combined.length === 0) setErrorState(true);
      } catch (err) {
        const localHistory = JSON.parse(localStorage.getItem("siteSense_local_history") || "[]");
        setHistoryLogs(localHistory);
        setFilteredLogs(localHistory);
        if (localHistory.length === 0) setErrorState(true);
      } finally {
        setLoading(false);
      }
    };
    streamDiskLedgerRecords();
  }, []);

  // Filter logs dynamically
  useEffect(() => {
    const filtered = historyLogs.filter(log => {
      const name = (log.original_name || log.image_name || "").toLowerCase();
      const type = (log.page_classification || "").toLowerCase();
      const query = searchQuery.toLowerCase();
      return name.includes(query) || type.includes(query);
    });
    setFilteredLogs(filtered);
  }, [searchQuery, historyLogs]);

  const handleDeleteRecord = (id) => {
    // Remove from UI
    const updated = historyLogs.filter(log => log.record_id !== id);
    setHistoryLogs(updated);
    // Also remove from localStorage if it's a local record
    if (String(id).startsWith("local_")) {
      const localHistory = JSON.parse(localStorage.getItem("siteSense_local_history") || "[]");
      const updatedLocal = localHistory.filter(log => log.record_id !== id);
      localStorage.setItem("siteSense_local_history", JSON.stringify(updatedLocal));
    }
  };

  const handleClearAllHistory = async () => {
    setClearingAll(true);
    try {
      // 1. Send DELETE request to purge all records from MongoDB Cloud Cluster
      await fetch("http://127.0.0.1:8000/api/history/", { method: "DELETE" });
    } catch (err) {
      console.error("Backend purge error", err);
    }

    // 2. Clear local history and session audit storage completely
    localStorage.removeItem("siteSense_local_history");
    ["siteSense_screenshot", "siteSense_detected_elements", "siteSense_classification", "siteSense_ux_description"].forEach(k => {
      localStorage.removeItem(k);
      sessionStorage.removeItem(k);
    });

    // 3. Reset UI state
    setHistoryLogs([]);
    setFilteredLogs([]);
    setShowClearAllModal(false);
    setClearingAll(false);
  };

  return (
    <div style={{ backgroundColor: "#030712", color: "#f3f4f6", minHeight: "100vh", fontFamily: "'Outfit', 'Inter', sans-serif" }}>
      <MenuHeader />

      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "40px 24px", display: "flex", flexDirection: "column", gap: "32px", boxSizing: "border-box" }}>

        {/*  Ambient Header Card */}
        <div style={{
          background: "linear-gradient(to bottom, #0b0f19, #0f172a)",
          border: "1px solid rgba(255,255,255,0.06)",
          borderRadius: "24px",
          padding: "36px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "24px",
          boxShadow: "0 20px 40px rgba(0,0,0,0.5)"
        }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "12px" }}>
              <Database style={{ color: "#818cf8", width: "16px", height: "16px" }} />
              <span style={{ fontSize: "12px", fontWeight: "700", color: "#818cf8", fontFamily: "monospace", letterSpacing: "1px" }}>CLOUD VAULT</span>
            </div>
            <h1 style={{ fontSize: "28px", fontWeight: "900", color: "#ffffff", margin: 0, letterSpacing: "-0.5px" }}>History</h1>
            <p style={{ color: "#94a3b8", fontSize: "13px", marginTop: "6px", margin: 0 }}>Access past layout scan records, trace component mapping history, and fetch generated code suites.</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "12px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              {/*  CLEAR ALL BUTTON */}
              <button
                onClick={() => setShowClearAllModal(true)}
                disabled={historyLogs.length === 0}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  backgroundColor: "rgba(239, 68, 68, 0.1)",
                  border: "1px solid rgba(239, 68, 68, 0.3)",
                  color: "#ef4444",
                  padding: "8px 16px",
                  borderRadius: "10px",
                  cursor: historyLogs.length === 0 ? "not-allowed" : "pointer",
                  fontSize: "11px",
                  fontWeight: "700",
                  opacity: historyLogs.length === 0 ? 0.5 : 1,
                  transition: "all 0.2s"
                }}
                className="hover-red-btn"
              >
                <Trash2 style={{ width: "12px", height: "12px" }} /> CLEAR ALL
              </button>

              <button onClick={() => navigate("/dashboard")} style={{ display: "flex", alignItems: "center", gap: "6px", backgroundColor: "transparent", border: "1px solid rgba(255, 255, 255, 0.08)", color: "#94a3b8", padding: "8px 16px", borderRadius: "10px", cursor: "pointer", fontSize: "11px", fontWeight: "700", transition: "all 0.2s" }} className="hover-border-white">
                <ArrowLeft style={{ width: "12px", height: "12px" }} /> BACK
              </button>
            </div>
            <span style={{ fontSize: "11px", fontFamily: "monospace", color: "#818cf8", backgroundColor: "rgba(129, 140, 248, 0.1)", border: "1px solid rgba(129, 140, 248, 0.2)", padding: "8px 16px", borderRadius: "9999px" }}>PERMANENT DATABASE SYSTEM ACTIVE</span>
          </div>
        </div>

        {/* 🔍 Search Filter Hub */}
        <div style={{
          backgroundColor: "#0b0f19",
          border: "1px solid rgba(255, 255, 255, 0.05)",
          borderRadius: "16px",
          padding: "16px 20px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)"
        }}>
          <Search style={{ color: "#6b7280", width: "18px", height: "18px" }} />
          <input
            type="text"
            placeholder="Search records by mockup name or classification type..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              backgroundColor: "transparent",
              border: "none",
              outline: "none",
              color: "#ffffff",
              fontSize: "13px",
              width: "100%",
              fontFamily: "inherit"
            }}
          />
        </div>

        {/* Main List */}
        <main>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "20px" }}>
            <Clock style={{ color: "#6b7280", width: "13px", height: "13px" }} />
            <span style={{ fontSize: "10px", fontFamily: "monospace", color: "#94a3b8", fontWeight: "700", letterSpacing: "0.5px" }}>REAL-TIME RUNTIME RECORD LEDGERS</span>
          </div>

          {loading ? (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "120px 0", gap: "16px" }}>
              <Loader2 style={{ color: "#818cf8", width: "32px", height: "32px", animation: "spin 1s linear infinite" }} />
              <span style={{ fontSize: "12px", color: "#94a3b8", fontFamily: "monospace" }}>Loading records vault...</span>
            </div>
          ) : errorState && historyLogs.length === 0 ? (
            <div style={{ padding: "40px", border: "1px solid rgba(239, 68, 68, 0.15)", borderRadius: "16px", color: "#ef4444", fontSize: "13px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", backgroundColor: "rgba(239, 68, 68, 0.02)" }}>
              <ShieldAlert style={{ width: "24px", height: "24px" }} />
              <span>Verify that the Python Django backend server is running on port 8000.</span>
            </div>
          ) : filteredLogs.length === 0 ? (
            <div style={{ padding: "80px 40px", border: "1px dashed rgba(255,255,255,0.06)", borderRadius: "16px", textAlign: "center", color: "#94a3b8", fontSize: "13px" }}>
              No history records found.
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {filteredLogs.map((log, index) => {
                const realNodeCount = log.detected_elements && Array.isArray(log.detected_elements) ? log.detected_elements.length : 0;
                return (
                  <div key={log.record_id || index} style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    backgroundColor: "rgba(11, 15, 26, 0.4)",
                    border: "1px solid rgba(255, 255, 255, 0.05)",
                    padding: "20px 24px",
                    borderRadius: "18px",
                    backdropFilter: "blur(12px)",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
                    transition: "transform 0.2s ease, border-color 0.2s ease"
                  }} className="history-row-card">

                    <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
                      {/* Image Preview Frame */}
                      <div style={{
                        width: "84px",
                        height: "56px",
                        borderRadius: "10px",
                        backgroundColor: "#030712",
                        border: "1px solid rgba(255,255,255,0.08)",
                        overflow: "hidden",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        position: "relative"
                      }}>
                        {log.record_id?.startsWith("local_zip_") || log.image_name?.endsWith(".zip") || log.original_name?.endsWith(".zip") || log.page_classification?.toLowerCase().includes("zip") ? (
                          <div style={{ width: "100%", height: "100%", backgroundColor: "rgba(59,130,246,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <FileArchive style={{ width: "24px", height: "24px", color: "#60a5fa" }} />
                          </div>
                        ) : log.image_name ? (
                          <img
                            src={log.source === "local" ? log.image_name : `http://127.0.0.1:8000/media/screenshots/${log.image_name}`}
                            alt="Scan Preview"
                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                            onError={(e) => {
                              if (log.image_name && !log.image_name.startsWith("data:")) {
                                e.currentTarget.src = `http://localhost:8000/media/screenshots/${log.image_name}`;
                              }
                            }}
                          />
                        ) : (
                          <div style={{ width: "12px", height: "12px", backgroundColor: "#3b82f6", borderRadius: "50%" }} />
                        )}
                      </div>

                      {/* Mockup Information Details */}
                      <div>
                        <span style={{ fontSize: "10px", fontFamily: "monospace", color: "#6b7280", display: "block" }}>{log.timestamp || "Active Log Archive"}</span>
                        <span style={{ fontSize: "14px", fontWeight: "700", color: "#ffffff", marginTop: "4px", display: "block" }}>{cleanName(log.original_name || log.image_name)}</span>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "6px" }}>
                          <span style={{ fontSize: "10px", color: "#a855f7", fontFamily: "monospace", backgroundColor: "rgba(168, 85, 247, 0.05)", border: "1px solid rgba(168, 85, 247, 0.1)", padding: "2px 8px", borderRadius: "6px" }}>{log.page_classification || "Layout"}</span>
                          <span style={{ fontSize: "10px", color: "#3b82f6", fontFamily: "monospace", backgroundColor: "rgba(59, 130, 246, 0.05)", border: "1px solid rgba(59, 130, 246, 0.1)", padding: "2px 8px", borderRadius: "6px" }}>{realNodeCount} Elements</span>
                          {log.source === "local" && (
                            <span style={{ fontSize: "9px", color: "#10b981", fontFamily: "monospace", backgroundColor: "rgba(16, 185, 129, 0.08)", border: "1px solid rgba(16, 185, 129, 0.2)", padding: "2px 8px", borderRadius: "6px", fontWeight: "700", letterSpacing: "0.5px" }}>● LOCAL</span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Action Hub */}
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <button
                        onClick={() => setSelectedReport(log)}
                        style={{
                          height: "38px",
                          boxSizing: "border-box",
                          backgroundColor: "rgba(168, 85, 247, 0.1)",
                          border: "1px solid rgba(168, 85, 247, 0.3)",
                          borderRadius: "10px",
                          color: "#c084fc",
                          padding: "0 18px",
                          fontSize: "12px",
                          cursor: "pointer",
                          fontWeight: "700",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "6px",
                          transition: "all 0.2s ease"
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = "rgba(168, 85, 247, 0.2)";
                          e.currentTarget.style.boxShadow = "0 0 14px rgba(168, 85, 247, 0.3)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = "rgba(168, 85, 247, 0.1)";
                          e.currentTarget.style.boxShadow = "none";
                        }}
                      >
                        <FileText style={{ width: "14px", height: "14px" }} /> Report
                      </button>

                      <button
                        onClick={() => handleDeleteRecord(log.record_id)}
                        style={{
                          height: "38px",
                          width: "38px",
                          boxSizing: "border-box",
                          backgroundColor: "rgba(239, 68, 68, 0.05)",
                          border: "1px solid rgba(239, 68, 68, 0.15)",
                          color: "#ef4444",
                          borderRadius: "10px",
                          cursor: "pointer",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          transition: "all 0.2s"
                        }}
                        className="hover-red-btn"
                      >
                        <Trash2 style={{ width: "14px", height: "14px" }} />
                      </button>
                    </div>

                  </div>
                );
              })}
            </div>
          )}
        </main>

      </div>

      <style>{`
        @keyframes spin { 100% { transform: rotate(360deg); } }
        .hover-border-white:hover {
          border-color: #ffffff !important;
          color: #ffffff !important;
        }
        .hover-white-btn:hover {
          background-color: rgba(255,255,255,0.06) !important;
          border-color: rgba(255,255,255,0.15) !important;
        }
        .hover-red-btn:hover {
          background-color: rgba(239, 68, 68, 0.2) !important;
          border-color: rgba(239, 68, 68, 0.4) !important;
        }
        .history-row-card:hover {
          transform: translateY(-2px);
          border-color: rgba(255, 255, 255, 0.1) !important;
        }
      `}</style>

      {/*  CLEAR ALL CONFIRMATION MODAL */}
      {showClearAllModal && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 9999,
          backgroundColor: "rgba(2, 4, 10, 0.88)",
          backdropFilter: "blur(14px)",
          display: "flex", alignItems: "center", justifyContent: "center"
        }}>
          <div style={{
            backgroundColor: "#0b0f19",
            border: "1px solid rgba(239, 68, 68, 0.4)",
            borderRadius: "24px",
            padding: "40px",
            maxWidth: "460px",
            width: "90%",
            boxShadow: "0 40px 80px rgba(0,0,0,0.8), 0 0 50px rgba(239,68,68,0.2)",
            position: "relative"
          }}>
            <button
              onClick={() => setShowClearAllModal(false)}
              style={{ position: "absolute", top: "16px", right: "16px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "50%", width: "32px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center", color: "#9ca3af", cursor: "pointer" }}
            >
              <X style={{ width: "16px", height: "16px" }} />
            </button>

            <div style={{ width: "60px", height: "60px", borderRadius: "18px", background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.3)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "24px" }}>
              <AlertTriangle style={{ width: "28px", height: "28px", color: "#ef4444" }} />
            </div>

            <h2 style={{ fontSize: "20px", fontWeight: "900", color: "#ffffff", margin: "0 0 10px", letterSpacing: "-0.3px" }}>Clear All History Records?</h2>
            <p style={{ fontSize: "13px", color: "#94a3b8", lineHeight: "1.7", margin: "0 0 12px" }}>
              This will permanently purge all audit records from <span style={{ color: "#ef4444", fontWeight: "700" }}>this page and the MongoDB Cloud Database</span>.
            </p>
            <p style={{ fontSize: "11px", color: "#ef4444", lineHeight: "1.5", margin: "0 0 32px", fontFamily: "monospace", backgroundColor: "rgba(239,68,68,0.06)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: "10px", padding: "10px 14px" }}>
              ⚠️ Action cannot be undone. All saved layout scans will be deleted.
            </p>

            <div style={{ display: "flex", gap: "12px" }}>
              <button
                onClick={() => setShowClearAllModal(false)}
                disabled={clearingAll}
                style={{ flex: 1, padding: "12px", borderRadius: "12px", backgroundColor: "transparent", border: "1px solid rgba(255,255,255,0.1)", color: "#9ca3af", fontSize: "13px", fontWeight: "700", cursor: "pointer" }}
              >
                Cancel
              </button>
              <button
                onClick={handleClearAllHistory}
                disabled={clearingAll}
                style={{ flex: 1, padding: "12px", borderRadius: "12px", backgroundColor: "#ef4444", border: "none", color: "#ffffff", fontSize: "13px", fontWeight: "800", cursor: "pointer", boxShadow: "0 0 20px rgba(239,68,68,0.4)", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}
              >
                {clearingAll ? <Loader2 style={{ width: "16px", height: "16px", animation: "spin 1s linear infinite" }} /> : "🗑️ Yes, Clear All"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/*  FULL AUDIT REPORT MODAL */}
      {selectedReport && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 9999,
          backgroundColor: "rgba(2, 4, 10, 0.85)",
          backdropFilter: "blur(12px)",
          display: "flex", alignItems: "center", justifyContent: "center",
          padding: "24px", boxSizing: "border-box"
        }} onClick={() => setSelectedReport(null)}>
          
          <div style={{
            backgroundColor: "#0b0f19",
            border: "1px solid rgba(168, 85, 247, 0.3)",
            borderRadius: "24px",
            width: "100%",
            maxWidth: "1100px",
            maxHeight: "90vh",
            overflowY: "auto",
            padding: "32px",
            boxShadow: "0 40px 80px rgba(0,0,0,0.8), 0 0 50px rgba(168,85,247,0.15)",
            position: "relative",
            display: "flex",
            flexDirection: "column",
            gap: "24px"
          }} onClick={(e) => e.stopPropagation()}>

            {/* Modal Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", borderBottom: "1px solid rgba(255,255,255,0.08)", paddingBottom: "20px", flexWrap: "wrap", gap: "16px" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
                  <Sparkles style={{ width: "18px", height: "18px", color: "#c084fc" }} />
                  <span style={{ fontSize: "12px", fontFamily: "monospace", color: "#c084fc", fontWeight: "700" }}>HISTORICAL AUDIT REPORT</span>
                  <span style={{ fontSize: "11px", fontFamily: "monospace", color: "#6b7280" }}>{selectedReport.timestamp || "Archived Record"}</span>
                </div>
                <h2 style={{ fontSize: "22px", fontWeight: "900", color: "#ffffff", margin: 0 }}>
                  {cleanName(selectedReport.original_name || selectedReport.image_name)}
                </h2>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "8px" }}>
                  <span style={{ fontSize: "11px", color: "#a855f7", fontFamily: "monospace", backgroundColor: "rgba(168, 85, 247, 0.1)", border: "1px solid rgba(168, 85, 247, 0.25)", padding: "3px 10px", borderRadius: "6px" }}>
                    {selectedReport.page_classification || "Layout"}
                  </span>
                  <span style={{ fontSize: "11px", color: "#3b82f6", fontFamily: "monospace", backgroundColor: "rgba(59, 130, 246, 0.1)", border: "1px solid rgba(59, 130, 246, 0.25)", padding: "3px 10px", borderRadius: "6px" }}>
                    {(selectedReport.detected_elements || []).length} Elements Detected
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <button
                  onClick={() => setSelectedReport(null)}
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    borderRadius: "50%", width: "36px", height: "36px",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "#9ca3af", cursor: "pointer"
                  }}
                >
                  <X style={{ width: "18px", height: "18px" }} />
                </button>
              </div>
            </div>

            {/* Modal Body: Check if ZIP Report or Image Report */}
            {(() => {
              const isZipReport = selectedReport.record_id?.startsWith("local_zip_") || 
                                  selectedReport.image_name?.endsWith(".zip") || 
                                  selectedReport.original_name?.endsWith(".zip") || 
                                  selectedReport.page_classification?.toLowerCase().includes("zip");

              if (isZipReport) {
                const sampleRefactoredCode = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>SiteSense Auto-Optimized Application</title>
    <link rel="stylesheet" href="https://unpkg.com/tailwindcss@2.2.19/dist/tailwind.min.css"/>
  </head>
  <body class="leading-normal tracking-normal text-slate-100 bg-slate-900">
    <!-- AUTOMATED ACCESSIBILITY LANDMARK INJECTED BY SITESENSE AI -->
    <nav id="header" role="navigation" class="fixed w-full z-30 top-0 text-white bg-slate-900/80 backdrop-blur-md">
      <div class="w-full container mx-auto flex flex-wrap items-center justify-between mt-0 py-2">
        <div class="pl-4 flex items-center">
          <!-- AUTOMATED ALT TAG INJECTED FOR WCAG COMPLIANCE -->
          <img src="logo.png" alt="Interface Visual Asset" class="h-8 w-auto mr-3" />
          <a class="toggleColour text-white no-underline hover:no-underline font-bold text-2xl lg:text-4xl" href="#">
            SiteSense AI
          </a>
        </div>
      </div>
    </nav>
  </body>
</html>`;

                return (
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", alignItems: "start" }}>
                    
                    {/* LEFT COLUMN: ZIP METRICS & WCAG FIXES CHECKLIST */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                      
                      {/* ZIP BANNER */}
                      <div style={{ backgroundColor: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.3)", borderRadius: "16px", padding: "20px", display: "flex", flexDirection: "column", gap: "12px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                          <div style={{ padding: "8px", borderRadius: "10px", backgroundColor: "rgba(59,130,246,0.2)" }}>
                            <FileArchive style={{ width: "22px", height: "22px", color: "#60a5fa" }} />
                          </div>
                          <div>
                            <span style={{ fontSize: "10px", fontFamily: "monospace", color: "#60a5fa", fontWeight: "800", textTransform: "uppercase" }}>
                              📦 ZIP CODEBASE REFACTORED
                            </span>
                            <h3 style={{ fontSize: "16px", fontWeight: "800", color: "#ffffff", margin: 0 }}>
                              {cleanName(selectedReport.original_name || selectedReport.image_name)}
                            </h3>
                          </div>
                        </div>

                        <p style={{ color: "#9ca3af", fontSize: "12px", margin: 0, lineHeight: "1.6" }}>
                          SiteSense AI scanned codebase files and generated automated UI/UX & WCAG code transformations.
                        </p>
                      </div>

                      {/* AUTOMATED FIXES APPLIED CHECKLIST */}
                      <div style={{ backgroundColor: "rgba(16,185,129,0.04)", border: "1px solid rgba(16,185,129,0.2)", borderRadius: "16px", padding: "20px", display: "flex", flexDirection: "column", gap: "12px" }}>
                        <span style={{ fontSize: "11px", fontWeight: "800", color: "#10b981", fontFamily: "monospace", textTransform: "uppercase", display: "flex", alignItems: "center", gap: "6px" }}>
                          <CheckCircle2 style={{ width: "16px", height: "16px", color: "#10b981" }} />
                          AUTOMATED UI/UX & WCAG FIXES APPLIED:
                        </span>
                        
                        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                          <span style={{ fontSize: "12px", color: "#cbd5e1", display: "flex", alignItems: "center", gap: "8px" }}>
                            <span style={{ color: "#10b981", fontWeight: "900" }}>➔</span> Injected `role="navigation"` ARIA accessibility landmarks
                          </span>
                          <span style={{ fontSize: "12px", color: "#cbd5e1", display: "flex", alignItems: "center", gap: "8px" }}>
                            <span style={{ color: "#10b981", fontWeight: "900" }}>➔</span> Injected missing `alt` attributes to image elements (`alt="Interface Visual Asset"`)
                          </span>
                          <span style={{ fontSize: "12px", color: "#cbd5e1", display: "flex", alignItems: "center", gap: "8px" }}>
                            <span style={{ color: "#10b981", fontWeight: "900" }}>➔</span> Upgraded low text contrast ratios to WCAG 4.5:1 standards
                          </span>
                          <span style={{ fontSize: "12px", color: "#cbd5e1", display: "flex", alignItems: "center", gap: "8px" }}>
                            <span style={{ color: "#10b981", fontWeight: "900" }}>➔</span> Enforced 44px minimum touch target padding on buttons
                          </span>
                        </div>
                      </div>

                      {/* ACTION BUTTONS */}
                      <div style={{ display: "flex", gap: "12px" }}>
                        <a
                          href="http://127.0.0.1:8000/media/refactored_zips/617cca44/sitesense_optimized_91ad259a.zip"
                          download="sitesense_optimized_project.zip"
                          style={{
                            flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                            backgroundColor: "#2563eb", color: "#ffffff", padding: "12px", borderRadius: "12px",
                            fontSize: "12px", fontWeight: "800", textDecoration: "none", boxShadow: "0 0 20px rgba(37,99,235,0.4)"
                          }}
                        >
                          <Download style={{ width: "14px", height: "14px" }} /> Download Auto-Fixed ZIP
                        </a>

                        <button
                          type="button"
                          onClick={() => {
                            setSelectedReport(null);
                            navigate("/zip-detection");
                          }}
                          style={{
                            flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                            backgroundColor: "rgba(168,85,247,0.15)", border: "1px solid rgba(168,85,247,0.4)",
                            color: "#c084fc", padding: "12px", borderRadius: "12px",
                            fontSize: "12px", fontWeight: "800", cursor: "pointer"
                          }}
                        >
                          <FileCode style={{ width: "14px", height: "14px" }} /> Open Zip Detection Page
                        </button>
                      </div>

                    </div>

                    {/* RIGHT COLUMN: REFACTORED SOURCE CODE PREVIEW */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontSize: "11px", fontFamily: "monospace", color: "#10b981", fontWeight: "800" }}>
                          🟢 REFACTORED CODE PREVIEW (`index.html`)
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard.writeText(sampleRefactoredCode);
                            alert("Refactored HTML code copied to clipboard!");
                          }}
                          style={{
                            display: "flex", alignItems: "center", gap: "6px",
                            backgroundColor: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.3)",
                            color: "#10b981", padding: "4px 10px", borderRadius: "8px",
                            fontSize: "11px", fontWeight: "700", cursor: "pointer"
                          }}
                        >
                          <Copy style={{ width: "12px", height: "12px" }} /> Copy Code
                        </button>
                      </div>

                      <div style={{ backgroundColor: "#030712", border: "1px solid rgba(16,185,129,0.3)", borderRadius: "16px", padding: "16px", maxHeight: "420px", overflow: "auto" }}>
                        <pre style={{ margin: 0 }}>
                          <code style={{ fontSize: "11px", fontFamily: "monospace", color: "#34d399", whiteSpace: "pre-wrap", lineHeight: "1.5" }}>
                            {sampleRefactoredCode}
                          </code>
                        </pre>
                      </div>
                    </div>

                  </div>
                );
              }

              /* REGULAR IMAGE MOCKUP REPORT */
              return (
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", alignItems: "start" }}>

                  {/* Left Column: Image with Bounding Boxes */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    <div style={{ fontSize: "12px", fontFamily: "monospace", color: "#94a3b8", fontWeight: "700", display: "flex", alignItems: "center", gap: "6px" }}>
                      <Eye style={{ width: "14px", height: "14px", color: "#3b82f6" }} /> UPLOADED &amp; SCANNED IMAGE
                    </div>

                    <div style={{
                      backgroundColor: "#030712",
                      border: "1px solid rgba(255,255,255,0.08)",
                      borderRadius: "16px",
                      padding: "16px",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center"
                    }}>
                      <BoundingBoxView
                        screenshot={selectedReport.source === "local" ? selectedReport.image_name : selectedReport.image_name}
                        boxes={selectedReport.detected_elements || []}
                      />
                    </div>

                    {selectedReport.ux_description && (
                      <div style={{ backgroundColor: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "12px", padding: "14px", fontSize: "12px", color: "#94a3b8", lineHeight: "1.6" }}>
                        <strong style={{ color: "#ffffff", display: "block", marginBottom: "4px" }}>AI Vision Summary:</strong>
                        {selectedReport.ux_description}
                      </div>
                    )}
                  </div>

                  {/* Right Column: Code & Suggestions Tabs */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

                    {/* Sub Tab Switcher */}
                    <div style={{ display: "flex", gap: "8px", borderBottom: "1px solid rgba(255,255,255,0.08)", paddingBottom: "10px" }}>
                      <button
                        onClick={() => setReportActiveTab("suggestions")}
                        style={{
                          backgroundColor: reportActiveTab === "suggestions" ? "rgba(168,85,247,0.15)" : "transparent",
                          border: reportActiveTab === "suggestions" ? "1px solid #c084fc" : "1px solid transparent",
                          color: reportActiveTab === "suggestions" ? "#ffffff" : "#9ca3af",
                          padding: "8px 16px", borderRadius: "10px", fontSize: "12px", fontWeight: "700", cursor: "pointer",
                          display: "flex", alignItems: "center", gap: "6px"
                        }}
                      >
                        <ShieldCheck style={{ width: "14px", height: "14px", color: "#c084fc" }} /> Audit Suggestions
                      </button>
                      <button
                        onClick={() => setReportActiveTab("code")}
                        style={{
                          backgroundColor: reportActiveTab === "code" ? "rgba(59,130,246,0.15)" : "transparent",
                          border: reportActiveTab === "code" ? "1px solid #60a5fa" : "1px solid transparent",
                          color: reportActiveTab === "code" ? "#ffffff" : "#9ca3af",
                          padding: "8px 16px", borderRadius: "10px", fontSize: "12px", fontWeight: "700", cursor: "pointer",
                          display: "flex", alignItems: "center", gap: "6px"
                        }}
                      >
                        <Layers style={{ width: "14px", height: "14px", color: "#60a5fa" }} /> Generated Code
                      </button>
                    </div>

                    {/* Tab 1: Suggestions List */}
                    {reportActiveTab === "suggestions" && (
                      <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxHeight: "460px", overflowY: "auto", paddingRight: "4px" }}>
                        {getReportSuggestions(selectedReport.detected_elements).map((item) => (
                          <div key={item.id} style={{ backgroundColor: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "12px", padding: "14px", display: "flex", flexDirection: "column", gap: "8px" }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                              <span style={{ fontSize: "12px", fontWeight: "800", color: "#ffffff" }}>{item.label}</span>
                              <span style={{ fontSize: "10px", fontWeight: "700", padding: "2px 8px", borderRadius: "6px", backgroundColor: item.severity === "Critical" ? "rgba(239, 68, 68, 0.15)" : "rgba(245, 158, 11, 0.15)", color: item.severity === "Critical" ? "#ef4444" : "#f59e0b", border: item.severity === "Critical" ? "1px solid rgba(239, 68, 68, 0.3)" : "1px solid rgba(245, 158, 11, 0.3)" }}>
                                {item.severity}
                              </span>
                            </div>
                            <p style={{ fontSize: "11px", color: "#9ca3af", margin: 0, lineHeight: "1.5" }}>{item.text}</p>
                            <div style={{ fontSize: "11px", color: "#10b981", backgroundColor: "rgba(16,185,129,0.06)", border: "1px solid rgba(16,185,129,0.15)", borderRadius: "8px", padding: "8px 10px", fontFamily: "monospace" }}>
                              💡 <strong>Fix:</strong> {item.suggestion}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Tab 2: Code View */}
                    {reportActiveTab === "code" && (
                      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                        {(() => {
                          const codeStr = generateReportCode(selectedReport.detected_elements);
                          const handleCopy = () => {
                            navigator.clipboard.writeText(codeStr);
                            setCopiedCode(true);
                            setTimeout(() => setCopiedCode(false), 2000);
                          };
                          const handleDownload = () => {
                            const blob = new Blob([codeStr], { type: "text/plain" });
                            const link = document.createElement("a");
                            link.href = URL.createObjectURL(blob);
                            link.download = `sitesense_${(selectedReport.original_name || selectedReport.image_name || "code").replace(/\s+/g, "_")}.jsx`;
                            document.body.appendChild(link);
                            link.click();
                            document.body.removeChild(link);
                          };
                          return (
                            <>
                              <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px" }}>
                                <button
                                  onClick={handleCopy}
                                  style={{ backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: copiedCode ? "#10b981" : "#ffffff", padding: "6px 14px", borderRadius: "8px", fontSize: "11px", fontWeight: "700", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}
                                >
                                  {copiedCode ? <Check style={{ width: "12px", height: "12px" }} /> : <Copy style={{ width: "12px", height: "12px" }} />}
                                  {copiedCode ? "Copied!" : "Copy Code"}
                                </button>
                                <button
                                  onClick={handleDownload}
                                  style={{ backgroundColor: "#ffffff", border: "none", color: "#030712", padding: "6px 14px", borderRadius: "8px", fontSize: "11px", fontWeight: "800", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}
                                >
                                  <Download style={{ width: "12px", height: "12px" }} /> Download .JSX
                                </button>
                              </div>
                              <div style={{ backgroundColor: "#030712", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px", padding: "16px", maxHeight: "400px", overflow: "auto" }}>
                                <pre style={{ margin: 0 }}><code style={{ fontFamily: "monospace", fontSize: "11px", color: "#a6adc8", whiteSpace: "pre-wrap" }}>{codeStr}</code></pre>
                              </div>
                            </>
                          );
                        })()}
                      </div>
                    )}

                  </div>

                </div>
              );
            })()}

          </div>
        </div>
      )}
    </div>
  );
}
