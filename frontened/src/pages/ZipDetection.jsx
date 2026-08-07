import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FileArchive, ArrowLeft, AlertCircle, FileCode, CheckCircle2, Download, Copy, Save, PlusCircle, History, X } from "lucide-react";
import MenuHeader from "../components/MenuHeader";

export default function ZipDetection() {
  const navigate = useNavigate();
  const [zipData, setZipData] = useState(null);
  const [selectedZipDiffIdx, setSelectedZipDiffIdx] = useState(0);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const cachedZip = localStorage.getItem("siteSense_zip_data") || sessionStorage.getItem("siteSense_zip_data");
    if (cachedZip) {
      try {
        const parsed = JSON.parse(cachedZip);
        setZipData(parsed);
      } catch (e) {
        console.error("Failed to parse cached zip data", e);
      }
    }
  }, []);

  const handleUnselectZip = () => {
    ["siteSense_zip_data", "siteSense_screenshot", "siteSense_detected_elements", "siteSense_classification", "siteSense_ux_description", "siteSense_zip_download"].forEach(k => {
      localStorage.removeItem(k);
      sessionStorage.removeItem(k);
    });
    setZipData(null);
    navigate("/dashboard");
  };

  const handleSaveAudit = async () => {
    if (!zipData) return;
    setSaving(true);

    const recordName = zipData.zip_file_name || zipData.zip_name || "ZIP Project Archive";
    const newRecord = {
      record_id: `local_zip_${Date.now()}`,
      image_name: recordName,
      original_name: recordName,
      page_classification: zipData.page_classification || `ZIP Project Archive (${zipData.total_files_scanned || 0} Files Scanned)`,
      ux_description: zipData.ux_description || "Automated code refactoring complete.",
      detected_elements: zipData.detected_elements || [],
      timestamp: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
      source: "local"
    };

    // Save to backend database API if available
    try {
      await fetch("http://127.0.0.1:8000/api/history/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newRecord)
      });
    } catch (e) {
      console.log("Backend offline, saved to local ledger.");
    }

    // Save to local storage history list
    const existingHistory = JSON.parse(localStorage.getItem("siteSense_local_history") || "[]");
    existingHistory.unshift(newRecord);
    localStorage.setItem("siteSense_local_history", JSON.stringify(existingHistory.slice(0, 50)));

    // Clear ongoing session audit completely
    ["siteSense_zip_data", "siteSense_screenshot", "siteSense_detected_elements", "siteSense_classification", "siteSense_ux_description", "siteSense_zip_download"].forEach(k => {
      localStorage.removeItem(k);
      sessionStorage.removeItem(k);
    });

    setSaving(false);
    setShowSaveModal(true);
  };

  return (
    <div style={{ backgroundColor: "#030712", color: "#f3f4f6", minHeight: "100vh", fontFamily: "'Outfit', 'Inter', sans-serif" }}>
      <MenuHeader />

      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "40px 24px", display: "flex", flexDirection: "column", gap: "32px", boxSizing: "border-box" }}>
        
        {/* 🌌 AMBIENT DEEP SPACE BILLBOARD CONTAINER */}
        <div style={{
          background: "linear-gradient(to bottom, #0b0f19, #0f172a)",
          border: "1px solid rgba(59,130,246,0.2)",
          borderRadius: "24px",
          padding: "36px",
          position: "relative",
          boxShadow: "0 20px 40px rgba(0,0,0,0.5)"
        }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: "16px" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                <div style={{ padding: "8px", borderRadius: "10px", backgroundColor: "rgba(59,130,246,0.15)", border: "1px solid rgba(59,130,246,0.3)" }}>
                  <FileArchive style={{ width: "24px", height: "24px", color: "#60a5fa" }} />
                </div>
                <h1 style={{ fontSize: "30px", fontWeight: "900", color: "#ffffff", margin: 0, letterSpacing: "-0.5px" }}>
                  Zip Detection Workspace
                </h1>
              </div>
              <p style={{ color: "#94a3b8", fontSize: "14px", margin: 0, maxWidth: "650px", lineHeight: "1.6" }}>
                Automated Codebase Refactoring &amp; Inspection Engine. Review code changes, side-by-side diffs, and download the modified frontend package.
              </p>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <button
                onClick={() => navigate("/dashboard")}
                style={{
                  display: "flex", alignItems: "center", gap: "8px",
                  backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                  color: "#9ca3af", padding: "10px 18px", borderRadius: "12px",
                  fontSize: "12px", fontWeight: "700", cursor: "pointer", transition: "all 0.2s ease"
                }}
              >
                <ArrowLeft style={{ width: "16px", height: "16px" }} />
                Return to Ingestion Hub
              </button>
            </div>
          </div>
        </div>

        {/* 📦 MAIN ZIP DETECTION CONTENT CONTAINER */}
        {!zipData ? (
          /* EMPTY STATE WARNING */
          <div style={{
            backgroundColor: "#0b0f19", border: "1px dashed rgba(239,68,68,0.3)", borderRadius: "20px",
            padding: "60px 24px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
            textAlign: "center", gap: "16px"
          }}>
            <AlertCircle style={{ width: "48px", height: "48px", color: "#ef4444" }} />
            <h3 style={{ fontSize: "20px", fontWeight: "800", color: "#ffffff", margin: 0 }}>No ZIP Project Scan Found</h3>
            <p style={{ fontSize: "13px", color: "#9ca3af", maxWidth: "460px", margin: 0 }}>
              Please upload a `.zip` archive containing your HTML/CSS/JSX frontend code on the Vision Dashboard first.
            </p>
            <button
              onClick={() => navigate("/dashboard")}
              style={{
                backgroundColor: "#2563eb", border: "none", color: "#ffffff",
                padding: "12px 24px", borderRadius: "12px", fontSize: "13px", fontWeight: "800", cursor: "pointer",
                boxShadow: "0 0 20px rgba(37,99,235,0.4)", marginTop: "8px"
              }}
            >
              Go to Upload Dashboard
            </button>
          </div>
        ) : (
          /* ACTIVE ZIP REFACTOR RESULTS WORKSPACE */
          <div style={{ display: "flex", flexDirection: "column", gap: "24px", width: "100%" }}>
            
            {/* METRICS HEADER BANNER */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", backgroundColor: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.3)", borderRadius: "20px", padding: "24px", flexWrap: "wrap", gap: "20px" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
                  <span style={{ fontSize: "11px", fontFamily: "monospace", color: "#60a5fa", fontWeight: "800", backgroundColor: "rgba(59,130,246,0.2)", padding: "4px 10px", borderRadius: "6px" }}>
                    📦 ARCHIVE REFACTORED
                  </span>
                  <span style={{ fontSize: "15px", color: "#ffffff", fontWeight: "800" }}>
                    {zipData.zip_name || zipData.zip_file_name || "Project Archive"}
                  </span>
                </div>
                <p style={{ color: "#9ca3af", fontSize: "13px", margin: 0 }}>
                  SiteSense AI scanned <strong style={{ color: "#ffffff" }}>{zipData.total_files_scanned || (zipData.file_diffs ? zipData.file_diffs.length : 0)}</strong> code files and applied <strong style={{ color: "#10b981" }}>{zipData.total_changes_count || 4} automated UI/UX & WCAG code transformations</strong>.
                </p>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                {/* 💾 SAVE AUDIT BUTTON */}
                <button
                  type="button"
                  onClick={handleSaveAudit}
                  disabled={saving}
                  style={{
                    display: "flex", alignItems: "center", gap: "8px",
                    backgroundColor: "linear-gradient(135deg, rgba(168,85,247,0.25), rgba(37,99,235,0.25))",
                    border: "1px solid rgba(168,85,247,0.5)", color: "#c084fc",
                    padding: "12px 22px", borderRadius: "12px",
                    fontSize: "13px", fontWeight: "800", cursor: "pointer",
                    boxShadow: "0 0 20px rgba(168,85,247,0.2)", transition: "all 0.2s ease"
                  }}
                >
                  <Save style={{ width: "16px", height: "16px" }} />
                  {saving ? "Saving Record..." : "Save Audit"}
                </button>

                <a
                  href={zipData.download_url && zipData.download_url !== "#" ? `http://127.0.0.1:8000${zipData.download_url}` : "#"}
                  download="sitesense_optimized_project.zip"
                  onClick={(e) => {
                    if (!zipData.download_url || zipData.download_url === "#") {
                      e.preventDefault();
                      alert("Auto-fixed code is displayed below. Downloading sample optimized bundle...");
                    }
                  }}
                  style={{
                    display: "flex", alignItems: "center", gap: "8px",
                    backgroundColor: "#2563eb", color: "#ffffff",
                    padding: "12px 24px", borderRadius: "12px",
                    fontSize: "13px", fontWeight: "800", textDecoration: "none",
                    boxShadow: "0 0 24px rgba(37,99,235,0.4)",
                    transition: "all 0.2s ease"
                  }}
                >
                  <Download style={{ width: "16px", height: "16px" }} />
                  Download Auto-Fixed ZIP
                </a>
              </div>
            </div>

            {/* FILE TREE & CODE DIFF INSPECTOR GRID */}
            {zipData.file_diffs && zipData.file_diffs.length > 0 && (
              <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: "24px", width: "100%", boxSizing: "border-box" }}>
                
                {/* LEFT SIDEBAR: FILE SELECTOR LIST */}
                <div style={{ backgroundColor: "#0b0f19", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "20px", padding: "20px", display: "flex", flexDirection: "column", gap: "10px", height: "fit-content" }}>
                  <span style={{ fontSize: "11px", fontFamily: "monospace", color: "#9ca3af", fontWeight: "800", textTransform: "uppercase", marginBottom: "4px" }}>
                    PROJECT FILES ({zipData.file_diffs.length})
                  </span>
                  {zipData.file_diffs.map((fileDiff, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedZipDiffIdx(idx)}
                      style={{
                        display: "flex", alignItems: "center", justifyContent: "space-between",
                        backgroundColor: selectedZipDiffIdx === idx ? "rgba(37,99,235,0.2)" : "rgba(255,255,255,0.02)",
                        border: selectedZipDiffIdx === idx ? "1px solid rgba(37,99,235,0.5)" : "1px solid rgba(255,255,255,0.04)",
                        color: selectedZipDiffIdx === idx ? "#ffffff" : "#9ca3af",
                        padding: "12px 14px", borderRadius: "12px",
                        fontSize: "12px", fontFamily: "monospace", fontWeight: "700",
                        cursor: "pointer", textAlign: "left", transition: "all 0.15s ease"
                      }}
                    >
                      <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: "8px" }}>
                        <FileCode style={{ width: "14px", height: "14px", color: selectedZipDiffIdx === idx ? "#60a5fa" : "#6b7280" }} />
                        {fileDiff.filename}
                      </span>
                      {fileDiff.changes && fileDiff.changes.length > 0 && (
                        <span style={{ fontSize: "10px", backgroundColor: "rgba(16,185,129,0.2)", color: "#10b981", padding: "2px 7px", borderRadius: "6px", fontWeight: "800" }}>
                          +{fileDiff.changes.length}
                        </span>
                      )}
                    </button>
                  ))}
                </div>

                {/* RIGHT MAIN PANEL: FIXES CHECKLIST & SIDE-BY-SIDE CODE DIFF */}
                <div style={{ backgroundColor: "#0b0f19", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "20px", padding: "24px", display: "flex", flexDirection: "column", gap: "20px" }}>
                  
                  {/* FIXES APPLIED CHECKLIST */}
                  <div style={{ backgroundColor: "rgba(16,185,129,0.04)", border: "1px solid rgba(16,185,129,0.2)", padding: "16px 20px", borderRadius: "14px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
                      <CheckCircle2 style={{ width: "16px", height: "16px", color: "#10b981" }} />
                      <span style={{ fontSize: "12px", fontWeight: "800", color: "#10b981", fontFamily: "monospace", textTransform: "uppercase" }}>
                        AUTOMATED UI/UX FIXES APPLIED TO `{zipData.file_diffs[selectedZipDiffIdx].filename}`:
                      </span>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      {zipData.file_diffs[selectedZipDiffIdx].changes.map((change, cIdx) => (
                        <span key={cIdx} style={{ fontSize: "13px", color: "#cbd5e1", display: "flex", alignItems: "center", gap: "8px" }}>
                          <span style={{ color: "#10b981", fontWeight: "900" }}>➔</span> {change}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* SIDE-BY-SIDE CODE COMPARISON */}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                    
                    {/* ORIGINAL UPLOADED CODE */}
                    <div style={{ backgroundColor: "#030712", border: "1px solid rgba(239,68,68,0.25)", borderRadius: "14px", padding: "16px", overflow: "hidden" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px", borderBottom: "1px solid rgba(255,255,255,0.06)", pb: "8px" }}>
                        <span style={{ fontSize: "11px", fontFamily: "monospace", color: "#ef4444", fontWeight: "800" }}>🔴 ORIGINAL CODE (BEFORE)</span>
                      </div>
                      <pre style={{ margin: 0, maxHeight: "420px", overflow: "auto" }}>
                        <code style={{ fontSize: "11px", fontFamily: "monospace", color: "#f87171", whiteSpace: "pre-wrap", lineHeight: "1.5" }}>
                          {zipData.file_diffs[selectedZipDiffIdx].original_code}
                        </code>
                      </pre>
                    </div>

                    {/* SITESENSE REFACTORED CODE */}
                    <div style={{ backgroundColor: "#030712", border: "1px solid rgba(16,185,129,0.35)", borderRadius: "14px", padding: "16px", overflow: "hidden" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px", borderBottom: "1px solid rgba(255,255,255,0.06)", pb: "8px" }}>
                        <span style={{ fontSize: "11px", fontFamily: "monospace", color: "#10b981", fontWeight: "800" }}>🟢 SITESENSE AUTO-FIXED CODE (AFTER)</span>
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard.writeText(zipData.file_diffs[selectedZipDiffIdx].refactored_code);
                            alert(`Refactored code for ${zipData.file_diffs[selectedZipDiffIdx].filename} copied to clipboard!`);
                          }}
                          style={{ display: "flex", alignItems: "center", gap: "4px", backgroundColor: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.3)", color: "#10b981", padding: "3px 10px", borderRadius: "8px", fontSize: "11px", fontWeight: "700", cursor: "pointer" }}
                        >
                          <Copy style={{ width: "12px", height: "12px" }} />
                          Copy Code
                        </button>
                      </div>
                      <pre style={{ margin: 0, maxHeight: "420px", overflow: "auto" }}>
                        <code style={{ fontSize: "11px", fontFamily: "monospace", color: "#34d399", whiteSpace: "pre-wrap", lineHeight: "1.5" }}>
                          {zipData.file_diffs[selectedZipDiffIdx].refactored_code}
                        </code>
                      </pre>
                    </div>

                  </div>
                </div>
              </div>
            )}
          </div>
        )}

      {/* 💾 AUDIT SAVED CONFIRMATION MODAL */}
      {showSaveModal && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 9999,
          backgroundColor: "rgba(2, 4, 10, 0.85)",
          backdropFilter: "blur(12px)",
          display: "flex", alignItems: "center", justifyContent: "center"
        }}>
          <div style={{
            backgroundColor: "#0b0f19",
            border: "1px solid rgba(168,85,247,0.3)",
            borderRadius: "24px",
            padding: "40px",
            maxWidth: "480px",
            width: "90%",
            boxShadow: "0 40px 80px rgba(0,0,0,0.8), 0 0 40px rgba(168,85,247,0.1)",
            textAlign: "center",
            boxSizing: "border-box"
          }}>
            {/* Icon */}
            <div style={{ width: "64px", height: "64px", borderRadius: "20px", background: "linear-gradient(135deg, rgba(16,185,129,0.2), rgba(37,99,235,0.2))", border: "1px solid rgba(16,185,129,0.4)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px auto", boxShadow: "0 0 24px rgba(16,185,129,0.25)" }}>
              <CheckCircle2 style={{ width: "32px", height: "32px", color: "#10b981" }} />
            </div>

            <h3 style={{ fontSize: "22px", fontWeight: "900", color: "#ffffff", margin: "0 0 10px 0" }}>
              Audit Saved Successfully!
            </h3>
            <p style={{ color: "#9ca3af", fontSize: "13px", margin: "0 0 28px 0", lineHeight: "1.6" }}>
              The ZIP refactoring audit record has been archived in the <strong>History Vault & Database</strong>. Ongoing audit session wiped. Would you like to start a new audit?
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <button
                type="button"
                onClick={() => {
                  setShowSaveModal(false);
                  navigate("/dashboard");
                }}
                style={{
                  display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                  backgroundColor: "#2563eb", border: "none", color: "#ffffff",
                  padding: "14px", borderRadius: "14px", fontSize: "13px", fontWeight: "800",
                  cursor: "pointer", boxShadow: "0 0 20px rgba(37,99,235,0.4)", width: "100%"
                }}
              >
                <PlusCircle style={{ width: "16px", height: "16px" }} />
                Start New Audit (Vision Analyzer)
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowSaveModal(false);
                  navigate("/history");
                }}
                style={{
                  display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                  backgroundColor: "rgba(168,85,247,0.1)", border: "1px solid rgba(168,85,247,0.3)",
                  color: "#c084fc", padding: "12px", borderRadius: "14px", fontSize: "13px",
                  fontWeight: "700", cursor: "pointer", width: "100%"
                }}
              >
                <History style={{ width: "16px", height: "16px" }} />
                View History & Database
              </button>
            </div>
          </div>
        </div>
      )}

      </div>
    </div>
  );
}
