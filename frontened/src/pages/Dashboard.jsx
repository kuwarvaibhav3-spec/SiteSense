import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Upload, RefreshCw, Sparkles, LayoutGrid, Cpu, ShieldCheck, Code, GitCompare, History, FileText, CheckCircle2, Eye, ShieldAlert, PlusCircle, X, FileArchive } from "lucide-react";
import MenuHeader from "../components/MenuHeader";
import FileUpload from "../components/FileUpload";
import BoundingBoxView from "../components/BoundingBoxView";

export default function Dashboard() {
  const navigate = useNavigate();

  // Core Processing Pipeline Ingestion States
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(""); // Default empty view
  const [processing, setProcessing] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false); // Default inactive visual overlays
  const [customDetectedElements, setCustomDetectedElements] = useState(null);
  const [customScreenshot, setCustomScreenshot] = useState(null);

  // Track selected presentation sample preset index (presets removed)
  const [selectedPresetIdx, setSelectedPresetIdx] = useState(-1); // Default no preset active

  const [zipData, setZipData] = useState(null);
  const [selectedZipDiffIdx, setSelectedZipDiffIdx] = useState(0);

  // Category filter state parameters for the lower Suggestions Panel
  const [activeCategoryFilter, setActiveCategoryFilter] = useState("all");

  // Tab State parameters for code compiler tabs
  const [codeMode, setCodeMode] = useState("Full");
  const [copied, setCopied] = useState(false);
  const [showNewAuditModal, setShowNewAuditModal] = useState(false);

  React.useEffect(() => {
    const cachedZip = localStorage.getItem("siteSense_zip_data") || sessionStorage.getItem("siteSense_zip_data");
    const cachedScreenshot = localStorage.getItem("siteSense_screenshot") || sessionStorage.getItem("siteSense_screenshot");
    const cachedElements = localStorage.getItem("siteSense_detected_elements") || sessionStorage.getItem("siteSense_detected_elements");

    if (cachedZip) {
      try {
        setZipData(JSON.parse(cachedZip));
        setPreviewUrl("ZIP_ARCHIVE_ACTIVE");
        setUploadSuccess(true);
      } catch (e) {}
    } else if (cachedScreenshot && cachedElements) {
      setPreviewUrl(cachedScreenshot);
      setCustomScreenshot(cachedScreenshot);
      try {
        setCustomDetectedElements(JSON.parse(cachedElements));
      } catch (e) {}
      setUploadSuccess(true);
    } else {
      setPreviewUrl("");
      setCustomScreenshot(null);
      setCustomDetectedElements(null);
      setUploadSuccess(false);
      setSelectedPresetIdx(-1);
      setZipData(null);
    }
  }, []);

  const samplePresets = [
    {
      score: "92/100",
      cat: "SAAS / ADMIN",
      title: "SaaS Analytics Dashboard",
      desc: "Modern data dashboard with navigation sidebar, KPI metric cards, and charts.",
      classification: "SaaS Analytics Dashboard Workspace (YOLOv8 + Vision Transformer)",
      imgUrl: "/preset_dashboard.png",
      elements: [
        { xmin: 0.05, ymin: 0.05, xmax: 0.95, ymax: 0.18, label: "Navbar Grid" },
        { xmin: 0.05, ymin: 0.22, xmax: 0.95, ymax: 0.42, label: "KPI Cards Grid" },
        { xmin: 0.05, ymin: 0.45, xmax: 0.52, ymax: 0.85, label: "Line Chart" },
        { xmin: 0.55, ymin: 0.45, xmax: 0.95, ymax: 0.85, label: "Ledger Table" },
        { xmin: 0.05, ymin: 0.88, xmax: 0.95, ymax: 0.98, label: "CTA Button" }
      ]
    },
    {
      score: "89/100",
      cat: "E-COMMERCE / RETAIL",
      title: "E-Commerce Store Landing",
      desc: "Clean online store interface featuring grid components and banner cards.",
      classification: "E-Commerce Retail Landing Matrix (YOLOv8 + Vision Transformer)",
      imgUrl: "/preset_ecommerce.png",
      elements: [
        { xmin: 0.02, ymin: 0.02, xmax: 0.98, ymax: 0.12, label: "Navbar Grid" },
        { xmin: 0.15, ymin: 0.18, xmax: 0.85, ymax: 0.50, label: "KPI Cards Grid" },
        { xmin: 0.02, ymin: 0.55, xmax: 0.48, ymax: 0.90, label: "Line Chart" },
        { xmin: 0.52, ymin: 0.55, xmax: 0.98, ymax: 0.90, label: "Ledger Table" },
        { xmin: 0.20, ymin: 0.92, xmax: 0.80, ymax: 0.98, label: "CTA Button" }
      ]
    }
  ];

  // Bounding box dataset for Suggestions Panel
  const boundingBoxesDataset = {
    navbar: {
      id: "navbar",
      title: "Primary Navigation Bar",
      category: "NAVBAR",
      percent: "98%",
      color: "#3b82f6",
      summary: "Top header layout matrix containing brand brand symbols, user navigation anchors, search query slots, and telemetry indicators.",
      tailwind: "flex justify-between items-center px-6 py-3.5 bg-[#0b0f19] border border-white/5 rounded-2xl shadow-xl",
      deficiencies: [
        { label: "Navbar Grid", group: "navbar", color: "#3b82f6", text: "Insufficient vertical touch padding layout parameters caught on search vectors.", suggestion: "Increase navigation padding parameters to 'py-3.5' cleanly." }
      ]
    },
    kpi: {
      id: "kpi",
      title: "Metric KPI Cards Grid",
      category: "CARD",
      percent: "96%",
      color: "#f97316",
      summary: "4-column grid array processing production data parameters fields: Gross MRR Revenue, Active Users Ingress, Bounce Drift, and Net Growth counters.",
      tailwind: "grid grid-cols-1 md:grid-cols-4 gap-4 mb-6",
      deficiencies: [
        { label: "KPI Cards Grid", group: "banner", color: "#f97316", text: "4-column grid displaying layout counters lacking explicit mobile wrap hooks.", suggestion: "Enforce uniform baseline layout constraints using grid-cols-1 md:grid-cols-4 rules." }
      ]
    },
    chart: {
      id: "chart",
      title: "Revenue Analytics Line Chart",
      category: "CARD",
      percent: "94%",
      color: "#10b981",
      summary: "Primary centralized visual grid line graph mapping historical timeline curves vs runtime pipeline parameters.",
      tailwind: "w-full h-64 bg-[#0b0f19] border border-white/5 rounded-2xl p-5",
      deficiencies: [
        { label: "Line Chart", group: "cards", color: "#10b981", text: "Secondary timeline line graph metrics fall slightly below contrast index thresholds.", suggestion: "Modify grid legend element strings color to solid slate-600 variables safely." }
      ]
    },
    transactions: {
      id: "transactions",
      title: "Recent Customer Transactions",
      category: "CARD",
      percent: "91%",
      color: "#a855f7",
      summary: "Data table matrix tracking localized client ingress rows, time logs index counters, and success validation badges.",
      tailwind: "bg-[#0b0f19] border border-white/5 rounded-2xl p-5 shadow-lg",
      deficiencies: [
        { label: "Ledger Table", group: "cards", color: "#a855f7", text: "Transaction secure grid layers missing implicit overflow wrap containers.", suggestion: "Wrap active framework table tables inside modern shadow metrics properties." }
      ]
    },
    cta: {
      id: "cta",
      title: "Export Analytics CTA Button",
      category: "BUTTON",
      percent: "97%",
      color: "#ec4899",
      summary: "High-contrast action trigger component button binding bulk table CSV data download exports logs sequences.",
      tailwind: "px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs",
      deficiencies: [
        { label: "CTA Button", group: "footer", color: "#ec4899", text: "Bulk export button layout target parameters bound restricts fluid viewports bounds.", suggestion: "Inject standard dynamic padding bounds constants 'px-5 py-2.5 font-bold'." }
      ]
    }
  };

  // 📡 5-ELEMENT ALIGNMENT SCHEMA MATRIX FOR NEON OVERLAYS
  const classColorMap = {
    "Navbar Grid": { border: "#2563eb", bg: "rgba(37, 99, 235, 0.04)" },
    "KPI Cards Grid": { border: "#f97316", bg: "rgba(249, 115, 22, 0.04)" },
    "Line Chart": { border: "#10b981", bg: "rgba(16, 185, 129, 0.03)" },
    "Ledger Table": { border: "#a855f7", bg: "rgba(168, 85, 247, 0.03)" },
    "CTA Button": { border: "#ec4899", bg: "rgba(236, 72, 153, 0.04)" }
  };

  const handleUploadSuccess = (data) => {
    if (data.ingestion_mode === "zip") {
      setZipData(data);
      setPreviewUrl("ZIP_ARCHIVE_ACTIVE");
      setUploadSuccess(true);
      setSelectedPresetIdx(-1);
      setSelectedZipDiffIdx(0);
      localStorage.setItem("siteSense_zip_data", JSON.stringify(data));
      localStorage.setItem("siteSense_detected_elements", JSON.stringify(data.detected_elements || []));
      localStorage.setItem("siteSense_classification", data.page_classification || "ZIP Project Archive");
      localStorage.setItem("siteSense_ux_description", data.ux_description || "");
      if (data.download_url) localStorage.setItem("siteSense_zip_download", data.download_url);
    } else {
      setZipData(null);
      localStorage.removeItem("siteSense_zip_data");
      const imageToDisplay = data.selectedImage || data.image;
      setCustomDetectedElements(data.detected_elements);
      setCustomScreenshot(imageToDisplay);
      setPreviewUrl(imageToDisplay);
      setUploadSuccess(true);
      setSelectedPresetIdx(-1);

      localStorage.setItem("siteSense_detected_elements", JSON.stringify(data.detected_elements));
      localStorage.setItem("siteSense_classification", data.page_classification || "Custom Layout Scan");
      localStorage.setItem("siteSense_ux_description", data.ux_description || "");
      localStorage.setItem("siteSense_screenshot", imageToDisplay);
    }
  };

  const selectPreset = (idx) => {
    setSelectedPresetIdx(idx);
    setPreviewUrl(samplePresets[idx].imgUrl);
    setUploadSuccess(true);
    setCustomDetectedElements(null);
    setCustomScreenshot(null);
    setZipData(null);
    localStorage.removeItem("siteSense_zip_data");

    localStorage.setItem("siteSense_detected_elements", JSON.stringify(samplePresets[idx].elements));
    localStorage.setItem("siteSense_classification", samplePresets[idx].classification);
    localStorage.setItem("siteSense_ux_description", samplePresets[idx].desc);
    localStorage.setItem("siteSense_screenshot", samplePresets[idx].imgUrl);
  };

  const handleAssetPipelineSubmit = (e) => {
    if (e) e.preventDefault();
    setProcessing(true);

    if (zipData || localStorage.getItem("siteSense_zip_data")) {
      setTimeout(() => {
        setProcessing(false);
        navigate("/zip-detection");
      }, 1000);
      return;
    }

    const chosenPreset = selectedPresetIdx >= 0 ? samplePresets[selectedPresetIdx] : null;
    const elementsToSave = chosenPreset
      ? chosenPreset.elements
      : (customDetectedElements || [
        { xmin: 0.02, ymin: 0.02, xmax: 0.98, ymax: 0.12, label: "Navbar Grid" },
        { xmin: 0.15, ymin: 0.18, xmax: 0.85, ymax: 0.50, label: "KPI Cards Grid" },
        { xmin: 0.02, ymin: 0.55, xmax: 0.48, ymax: 0.90, label: "Line Chart" },
        { xmin: 0.52, ymin: 0.55, xmax: 0.98, ymax: 0.90, label: "Ledger Table" },
        { xmin: 0.20, ymin: 0.92, xmax: 0.80, ymax: 0.98, label: "CTA Button" }
      ]);

    const classificationName = chosenPreset
      ? chosenPreset.classification
      : "SiteSense Custom Layout Scan";

    localStorage.setItem("siteSense_detected_elements", JSON.stringify(elementsToSave));
    localStorage.setItem("siteSense_classification", classificationName);
    if (previewUrl) localStorage.setItem("siteSense_screenshot", previewUrl);

    setTimeout(() => {
      setProcessing(false);
      navigate("/yolov8-detection");
    }, 1200);
  };

  // Save current session to localStorage history and reset everything
  const handleNewAudit = () => {
    const screenshot = localStorage.getItem("siteSense_screenshot");
    const elements = localStorage.getItem("siteSense_detected_elements");
    const classification = localStorage.getItem("siteSense_classification");
    const description = localStorage.getItem("siteSense_ux_description");

    // Only save if there's meaningful data
    if (screenshot || elements) {
      const existingHistory = JSON.parse(localStorage.getItem("siteSense_local_history") || "[]");
      const newRecord = {
        record_id: `local_${Date.now()}`,
        image_name: screenshot || "",
        original_name: screenshot ? screenshot.split("/").pop() : "Custom Upload",
        page_classification: classification || "Unknown Layout",
        ux_description: description || "",
        detected_elements: elements ? JSON.parse(elements) : [],
        timestamp: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
        source: "local"
      };
      existingHistory.unshift(newRecord);
      localStorage.setItem("siteSense_local_history", JSON.stringify(existingHistory.slice(0, 50)));
    }

    // Clear all session audit data completely
    ["siteSense_screenshot", "siteSense_detected_elements",
      "siteSense_classification", "siteSense_ux_description"].forEach(k => {
        localStorage.removeItem(k);
        sessionStorage.removeItem(k);
      });

    // Reset UI state completely
    setPreviewUrl("");
    setSelectedPresetIdx(-1);
    setCustomDetectedElements(null);
    setCustomScreenshot(null);
    setUploadSuccess(false);
    setShowNewAuditModal(false);
  };

  const handleUnselectImage = () => {
    setPreviewUrl("");
    setZipData(null);
    setSelectedPresetIdx(-1);
    setCustomDetectedElements(null);
    setCustomScreenshot(null);
    setUploadSuccess(false);
    ["siteSense_screenshot", "siteSense_detected_elements",
      "siteSense_classification", "siteSense_ux_description", "siteSense_zip_data", "siteSense_zip_download"].forEach(k => {
        localStorage.removeItem(k);
        sessionStorage.removeItem(k);
      });
  };

  const activeDisplayElements = selectedPresetIdx >= 0
    ? samplePresets[selectedPresetIdx].elements
    : (customDetectedElements || []);

  // Helper function to build dynamic react code outputs
  const buildDynamicSourceCode = (mode) => {
    let navbarCode = `  {/* 🧭 NAVIGATION LAYER */}\n  <nav className="w-full h-16 border border-white/5 bg-white/[0.02] backdrop-blur-md rounded-xl flex items-center px-6 justify-between shadow-lg">\n    <span className="text-xs font-mono text-blue-400 font-bold">SITESENSE.AI</span>\n  </nav>\n`;
    let kpiCode = `  {/* 📊 METRIC CARD GRID */}\n  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">\n    {Array.from({ length: 4 }).map((_, i) => (\n      <div key={i} className="p-4 bg-white/[0.01] border border-white/5 rounded-xl">\n        <div className="h-4 w-12 bg-white/10 rounded mb-2" />\n      </div>\n    ))}\n  </div>\n`;

    if (mode === "Half") {
      return `import React from 'react';\n\nexport default function PartialComponentView() {\n  return (\n    <div className="w-full p-6 bg-neutral-950 text-white rounded-2xl border border-white/5">\n${navbarCode}${kpiCode}\n    </div>\n  );\n}`;
    }

    return `import React from 'react';\n\nexport default function FullScaleWorkspaceView() {\n  return (\n    <div className="min-h-screen bg-neutral-950 text-white p-6 flex flex-col">\n${navbarCode}${kpiCode}\n    </div>\n  );\n}`;
  };

  const currentGeneratedSource = buildDynamicSourceCode(codeMode);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(currentGeneratedSource);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadCodeFile = () => {
    setDownloading(true);
    const blobObject = new Blob([currentGeneratedSource], { type: "text/plain" });
    const downloadLink = document.createElement("a");
    downloadLink.href = URL.createObjectURL(blobObject);
    downloadLink.download = `sitesense_${codeMode.toLowerCase()}.jsx`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
    setTimeout(() => setDownloading(false), 1500);
  };

  const allDeficiencies = Object.values(boundingBoxesDataset).flatMap(box => box.deficiencies);
  const filteredDeficiencies = allDeficiencies.filter(def => {
    if (activeCategoryFilter === "all") return true;
    if (activeCategoryFilter === "navbar" && def.group === "navbar") return true;
    if (activeCategoryFilter === "banner" && def.group === "banner") return true;
    if (activeCategoryFilter === "cards" && def.group === "cards") return true;
    if (activeCategoryFilter === "footer" && def.group === "footer") return true;
    return false;
  });

  const menuItems = [
    { name: "Vision Analyzer", path: "/dashboard", icon: LayoutGrid, active: true },
    { name: "YOLOv8 Detection", path: "/yolov8-detection", icon: Sparkles },
    { name: "Model Pipeline", path: "/pipeline", icon: Cpu },
    { name: "UI/UX Audit", path: "/audit", icon: ShieldCheck },
    { name: "Code Gen", path: "/codegen", icon: Code },
    { name: "UX Comparison", path: "/comparison", icon: GitCompare },
    { name: "History & Database", path: "/history", icon: History },
    { name: "Architecture Docs", path: "/dashboard", icon: FileText }
  ];

  return (
    <div style={{ backgroundColor: "#030712", color: "#f3f4f6", minHeight: "100vh", fontFamily: "'Outfit', 'Inter', sans-serif" }}>
      <MenuHeader />

      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "40px 24px", display: "flex", flexDirection: "column", gap: "32px", boxSizing: "border-box" }}>

        {/*  AMBIENT DEEP SPACE BILLBOARD CONTAINER */}
        <div style={{
          background: "linear-gradient(to bottom, #0b0f19, #0f172a)",
          border: "1px solid rgba(255,255,255,0.06)",
          borderRadius: "24px",
          padding: "40px",
          position: "relative",
          boxShadow: "0 20px 40px rgba(0,0,0,0.5)"
        }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: "16px" }}>
            <div>
              <h1 style={{ fontSize: "32px", fontWeight: "900", color: "#ffffff", margin: "0 0 12px 0", letterSpacing: "-0.5px" }}>
                Vision Analyzer Dashboard
              </h1>
              <p style={{ color: "#94a3b8", fontSize: "14px", margin: 0, maxWidth: "600px", lineHeight: "1.6" }}>
                Upload snapshots or select preset mockups to run localized visual layout scans and retrieve clean code outputs.
              </p>
            </div>
            {/* New Audit Button — only shown when a scan is active */}
            {previewUrl && (
            <button
              onClick={() => setShowNewAuditModal(true)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                background: "linear-gradient(135deg, rgba(37,99,235,0.2), rgba(168,85,247,0.2))",
                border: "1px solid rgba(168,85,247,0.4)",
                color: "#c084fc",
                padding: "11px 22px",
                borderRadius: "12px",
                fontSize: "13px",
                fontWeight: "800",
                cursor: "pointer",
                transition: "all 0.2s ease",
                whiteSpace: "nowrap",
                fontFamily: "'Outfit', 'Inter', sans-serif",
                boxShadow: "0 0 20px rgba(168,85,247,0.15)"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "linear-gradient(135deg, rgba(37,99,235,0.35), rgba(168,85,247,0.35))";
                e.currentTarget.style.borderColor = "rgba(168,85,247,0.7)";
                e.currentTarget.style.boxShadow = "0 0 30px rgba(168,85,247,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "linear-gradient(135deg, rgba(37,99,235,0.2), rgba(168,85,247,0.2))";
                e.currentTarget.style.borderColor = "rgba(168,85,247,0.4)";
                e.currentTarget.style.boxShadow = "0 0 20px rgba(168,85,247,0.15)";
              }}
            >
              <PlusCircle style={{ width: "16px", height: "16px" }} />
              New Audit
            </button>
            )}
          </div>
        </div>

        {/*  SINGLE-COLUMN ASSET PROCESSING ZONE */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "32px", margin: 0, alignItems: "start" }}>

          {/* DYNAMIC DRAG-AND-DROP UPLOAD CARD */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyItems: "center", width: "100%" }}>
              <span style={{ fontSize: "11px", fontFamily: "monospace", color: "#2563eb", fontWeight: "700", textTransform: "uppercase" }}>Ingestion Gate</span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{
                border: "2px dashed rgba(255,255,255,0.08)",
                borderRadius: "16px",
                backgroundColor: "rgba(11,15,25,0.3)",
                minHeight: "550px",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                position: "relative",
                overflow: "hidden"
              }}>
                {zipData || previewUrl === "ZIP_ARCHIVE_ACTIVE" ? (
                  <div style={{
                    width: "100%", maxWidth: "520px",
                    backgroundColor: "rgba(11, 15, 26, 0.8)",
                    border: "1px solid rgba(59, 130, 246, 0.4)",
                    borderRadius: "20px", padding: "32px 24px",
                    display: "flex", flexDirection: "column", alignItems: "center", gap: "20px",
                    position: "relative", backdropFilter: "blur(12px)",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.6), 0 0 30px rgba(59, 130, 246, 0.15)"
                  }}>
                    {/* ❌ OVERLAY CROSS MARK BUTTON TO UNSELECT ZIP ARCHIVE */}
                    <button
                      type="button"
                      onClick={handleUnselectImage}
                      title="Unselect ZIP File"
                      style={{
                        position: "absolute",
                        top: "16px",
                        right: "16px",
                        zIndex: 30,
                        width: "36px",
                        height: "36px",
                        borderRadius: "50%",
                        backgroundColor: "rgba(10, 6, 20, 0.85)",
                        border: "1px solid rgba(239, 68, 68, 0.4)",
                        color: "#f87171",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        boxShadow: "0 4px 20px rgba(0,0,0,0.7)",
                        transition: "all 0.2s ease"
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = "#ef4444";
                        e.currentTarget.style.color = "#ffffff";
                        e.currentTarget.style.borderColor = "#ef4444";
                        e.currentTarget.style.transform = "scale(1.1)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "rgba(10, 6, 20, 0.85)";
                        e.currentTarget.style.color = "#f87171";
                        e.currentTarget.style.borderColor = "rgba(239, 68, 68, 0.4)";
                        e.currentTarget.style.transform = "scale(1)";
                      }}
                    >
                      <X style={{ width: "18px", height: "18px" }} />
                    </button>

                    {/* ZIP Icon Badge */}
                    <div style={{
                      width: "64px", height: "64px", borderRadius: "18px",
                      backgroundColor: "rgba(59, 130, 246, 0.15)",
                      border: "1px solid rgba(59, 130, 246, 0.4)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      boxShadow: "0 0 24px rgba(59, 130, 246, 0.25)"
                    }}>
                      <FileArchive style={{ width: "32px", height: "32px", color: "#60a5fa" }} />
                    </div>

                    {/* File Details */}
                    <div style={{ textAlign: "center" }}>
                      <span style={{ fontSize: "11px", fontFamily: "monospace", color: "#60a5fa", fontWeight: "800", backgroundColor: "rgba(59, 130, 246, 0.2)", padding: "3px 10px", borderRadius: "6px", textTransform: "uppercase" }}>
                        📦 ZIP ARCHIVE SELECTED
                      </span>
                      <h3 style={{ fontSize: "18px", fontWeight: "800", color: "#ffffff", marginTop: "10px", marginBottom: "6px" }}>
                        {zipData?.zip_file_name || zipData?.zip_name || "Project Archive.zip"}
                      </h3>
                      <p style={{ fontSize: "12px", color: "#9ca3af", margin: 0, lineHeight: "1.5" }}>
                        {zipData?.total_files_scanned || (zipData?.file_diffs ? zipData.file_diffs.length : 3)} project files scanned &amp; ready. Click <strong>"Initialize Layout Scan"</strong> below to inspect.
                      </p>
                    </div>
                  </div>
                ) : previewUrl ? (
                  <>
                    {/*  OVERLAY CROSS MARK BUTTON TO UNSELECT IMAGE */}
                    <button
                      type="button"
                      onClick={handleUnselectImage}
                      title="Unselect Image"
                      style={{
                        position: "absolute",
                        top: "16px",
                        right: "16px",
                        zIndex: 30,
                        width: "38px",
                        height: "38px",
                        borderRadius: "50%",
                        backgroundColor: "rgba(10, 6, 20, 0.85)",
                        border: "1px solid rgba(239, 68, 68, 0.4)",
                        color: "#f87171",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        boxShadow: "0 4px 20px rgba(0,0,0,0.7)",
                        backdropFilter: "blur(8px)",
                        WebkitBackdropFilter: "blur(8px)",
                        transition: "all 0.2s ease"
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = "#ef4444";
                        e.currentTarget.style.color = "#ffffff";
                        e.currentTarget.style.borderColor = "#ef4444";
                        e.currentTarget.style.transform = "scale(1.1)";
                        e.currentTarget.style.boxShadow = "0 0 20px rgba(239, 68, 68, 0.6)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "rgba(10, 6, 20, 0.85)";
                        e.currentTarget.style.color = "#f87171";
                        e.currentTarget.style.borderColor = "rgba(239, 68, 68, 0.4)";
                        e.currentTarget.style.transform = "scale(1)";
                        e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.7)";
                      }}
                    >
                      <X style={{ width: "20px", height: "20px" }} />
                    </button>
                    {/* RENDER CLEAN UNANNOTATED SELECTED IMAGE (IMAGE 2) WITHOUT OVERLAY BOXES */}
                    <BoundingBoxView screenshot={previewUrl} boxes={[]} />
                  </>
                ) : (
                  <FileUpload onUploadSuccess={handleUploadSuccess} />
                )}
              </div>

              <button
                type="button"
                onClick={handleAssetPipelineSubmit}
                disabled={processing || !previewUrl}
                style={{
                  backgroundColor: processing || !previewUrl ? "rgba(255,255,255,0.02)" : "#2563eb",
                  border: "none",
                  color: processing || !previewUrl ? "#4b5563" : "#ffffff",
                  padding: "14px",
                  borderRadius: "12px",
                  fontSize: "13px",
                  fontWeight: "700",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px"
                }}
              >
                {processing ? <RefreshCw style={{ width: "16px", height: "16px", animation: "spin 1s linear infinite" }} /> : "Initialize Layout Scan"}
              </button>
            </div>
          </div>

        </div>

      </div>
      <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>

      {/*  NEW AUDIT CONFIRMATION MODAL */}
      {showNewAuditModal && (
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
            maxWidth: "460px",
            width: "90%",
            boxShadow: "0 40px 80px rgba(0,0,0,0.8), 0 0 40px rgba(168,85,247,0.1)",
            position: "relative",
            animation: "modalPop 0.2s ease-out"
          }}>
            {/* Close */}
            <button
              onClick={() => setShowNewAuditModal(false)}
              style={{ position: "absolute", top: "16px", right: "16px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "50%", width: "32px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center", color: "#9ca3af", cursor: "pointer" }}
            >
              <X style={{ width: "16px", height: "16px" }} />
            </button>

            {/* Icon */}
            <div style={{ width: "60px", height: "60px", borderRadius: "18px", background: "linear-gradient(135deg, rgba(37,99,235,0.2), rgba(168,85,247,0.2))", border: "1px solid rgba(168,85,247,0.3)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "24px", boxShadow: "0 0 20px rgba(168,85,247,0.15)" }}>
              <PlusCircle style={{ width: "28px", height: "28px", color: "#c084fc" }} />
            </div>

            <h2 style={{ fontSize: "20px", fontWeight: "900", color: "#ffffff", margin: "0 0 10px", letterSpacing: "-0.3px" }}>Start a New Audit?</h2>
            <p style={{ fontSize: "13px", color: "#94a3b8", lineHeight: "1.7", margin: "0 0 8px" }}>
              Your current scan session will be <span style={{ color: "#c084fc", fontWeight: "700" }}>saved to History</span> before clearing.
            </p>
            <p style={{ fontSize: "12px", color: "#6b7280", lineHeight: "1.6", margin: "0 0 32px", fontFamily: "monospace", backgroundColor: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "10px", padding: "10px 14px" }}>
              📦 Detected elements · classification · image · UX description → stored in History &amp; Database
            </p>

            <div style={{ display: "flex", gap: "12px" }}>
              <button
                onClick={() => setShowNewAuditModal(false)}
                style={{ flex: 1, padding: "12px", borderRadius: "12px", backgroundColor: "transparent", border: "1px solid rgba(255,255,255,0.1)", color: "#9ca3af", fontSize: "13px", fontWeight: "700", cursor: "pointer", transition: "all 0.2s" }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)"; e.currentTarget.style.color = "#ffffff"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "#9ca3af"; }}
              >
                Cancel
              </button>
              <button
                onClick={handleNewAudit}
                style={{ flex: 1, padding: "12px", borderRadius: "12px", background: "linear-gradient(135deg, #2563eb, #a855f7)", border: "none", color: "#ffffff", fontSize: "13px", fontWeight: "800", cursor: "pointer", boxShadow: "0 0 20px rgba(168,85,247,0.3)", transition: "all 0.2s" }}
                onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "0 0 30px rgba(168,85,247,0.5)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "0 0 20px rgba(168,85,247,0.3)"; }}
              >
                ✓ Save &amp; Start New
              </button>
            </div>
          </div>
          <style>{`@keyframes modalPop { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }`}</style>
        </div>
      )}
    </div>
  );
}
