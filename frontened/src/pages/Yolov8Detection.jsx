import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Terminal, RefreshCw, Sparkles, LayoutGrid, Cpu, ShieldCheck, Code, GitCompare, History, FileText, CheckCircle2, ShieldAlert, AlertCircle, AlertTriangle, Info, Search, ScanLine, Eye, PlusCircle, X, Save, BookmarkCheck } from "lucide-react";
import MenuHeader from "../components/MenuHeader";
import BoundingBoxView from "../components/BoundingBoxView";

export default function Yolov8Detection() {
  const navigate = useNavigate();
  const [selectedBoxNode, setSelectedBoxNode] = useState("kpi");
  const [hideLabelsToggle, setHideLabelsToggle] = useState(false);
  const [liveCount, setLiveCount] = useState(0);
  const [classification, setClassification] = useState("SaaS Analytics Dashboard Workspace (YOLOv8 + Vision Transformer)");
  const [detectedElements, setDetectedElements] = useState([]);
  const [hasClickedNode, setHasClickedNode] = useState(false);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState("All");
  const [severityFilter, setSeverityFilter] = useState("All");
  const [sortBy, setSortBy] = useState("Severity");
  const [searchQuery, setSearchQuery] = useState("");
  const [ignoredIssues, setIgnoredIssues] = useState(new Set());
  const [codeMode, setCodeMode] = useState("Full");
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [scannedImage, setScannedImage] = useState("");
  const [activeView, setActiveView] = useState("image"); // 'image' | 'code'
  const [showNewAuditModal, setShowNewAuditModal] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  //  LIVE STORAGE GATEWAY: Syncs data from active Dashboard upload session context
  useEffect(() => {
    const cachedElements = localStorage.getItem("siteSense_detected_elements");
    const cachedClass = localStorage.getItem("siteSense_classification");
    const cachedScreenshot = localStorage.getItem("siteSense_screenshot");
    if (cachedElements) {
      try {
        const parsed = JSON.parse(cachedElements);
        setLiveCount(parsed.length);
        setDetectedElements(parsed);
      } catch (e) {
        setDetectedElements([]);
        setLiveCount(0);
      }
    } else {
      setDetectedElements([]);
      setLiveCount(0);
    }

    if (cachedClass) {
      setClassification(cachedClass);
    } else {
      setClassification("");
    }

    if (cachedScreenshot) {
      setScannedImage(cachedScreenshot);
    } else {
      setScannedImage("");
    }
  }, []);

  // Map of component label strings to React JSX code blocks
  const componentCodeMap = {
    "Navbar Grid": `  {/*  PREMIUM NAVIGATION BAR HEADER */}\n  <nav className="w-full h-20 border border-white/5 bg-[#0b0f19]/80 backdrop-blur-xl rounded-2xl flex items-center px-8 justify-between shadow-2xl transition-all duration-300 hover:border-white/10">\n    <div className="flex items-center gap-3">\n      <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center font-bold text-white shadow-lg shadow-blue-500/20">S</div>\n      <span className="text-sm font-black tracking-wider text-white">SITESENSE <span className="text-blue-500 font-mono">v8.0</span></span>\n    </div>\n    <div className="hidden md:flex items-center gap-8">\n      {["Dashboard", "Analytics", "Audits", "Settings"].map((item, idx) => (\n        <a key={item} href="#" className={\`text-xs font-semibold tracking-wide transition-colors duration-200 \${idx === 0 ? "text-blue-400" : "text-neutral-400 hover:text-white"}\`}>{item}</a>\n      ))}\n    </div>\n    <div className="flex items-center gap-4">\n      <button className="px-4 py-2 bg-neutral-900 border border-white/10 hover:bg-neutral-800 transition-all text-neutral-300 hover:text-white text-xs font-bold rounded-lg shadow-md">Operator Console</button>\n      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 border border-white/20 cursor-pointer shadow-md" />\n    </div>\n  </nav>\n`,
    "navigation-search-bar": `  {/*  PREMIUM SEARCH NAVIGATION HEADER */}\n  <div className="w-full py-5 px-8 bg-[#0b0f19]/90 border border-white/5 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 shadow-xl">\n    <div className="flex items-center gap-3">\n      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />\n      <span className="text-xs font-mono font-bold text-neutral-300">SYSTEM SCAN CHANNELS ACTIVE</span>\n    </div>\n    <div className="relative w-full md:w-96 flex items-center bg-neutral-950 border border-white/10 rounded-xl focus-within:border-blue-500 transition-all px-4 py-2">\n      <input type="text" placeholder="Search layout elements..." className="bg-transparent border-none text-xs text-white w-full outline-none focus:ring-0" />\n      <span className="text-[9px] font-mono text-neutral-500 bg-neutral-900 px-2 py-0.5 rounded border border-white/5">CTRL + K</span>\n    </div>\n  </div>\n`,
    "KPI Cards Grid": `  {/*  PREMIUM METRICS KPI CARDS GRID */}\n  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">\n    {[\n      { title: "Gross MRR Influx", value: "$48,290.00", trend: "+12.4%", desc: "vs last month", color: "from-blue-500/10 to-indigo-500/10", border: "border-blue-500/20", text: "text-blue-400" },\n      { title: "Active Operators", value: "1,842 Users", trend: "+3.2%", desc: "realtime ingress", color: "from-emerald-500/10 to-teal-500/10", border: "border-emerald-500/20", text: "text-emerald-400" },\n      { title: "Telemetry Health", value: "99.98% SLA", trend: "+0.02%", desc: "cloud cluster status", color: "from-orange-500/10 to-amber-500/10", border: "border-orange-500/20", text: "text-orange-400" },\n      { title: "Anomaly Drift Rate", value: "0.04% Ratio", trend: "-18.5%", desc: "zero threat index", color: "from-pink-500/10 to-rose-500/10", border: "border-pink-500/20", text: "text-pink-400" }\n    ].map((card, idx) => (\n      <div key={idx} className={\`p-6 bg-gradient-to-br \${card.color} border \${card.border} rounded-2xl shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl\`}>\n        <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block mb-2">{card.title}</span>\n        <div className="flex items-baseline justify-between mb-1">\n          <span className="text-2xl font-black text-white">{card.value}</span>\n          <span className={\`text-xs font-bold \${card.text}\`}>{card.trend}</span>\n        </div>\n        <span className="text-[10px] text-neutral-500 font-medium">{card.desc}</span>\n      </div>\n    ))}\n  </div>\n`,
    "Line Chart": `  {/*  PREMIUM ANALYTICS AREA GRAPH GRAPH */}\n  <div className="w-full bg-[#0b0f19] border border-white/5 rounded-2xl p-6 shadow-2xl hover:border-white/10 transition-all duration-300">\n    <div className="flex justify-between items-center mb-6">\n      <div>\n        <h3 className="text-sm font-bold text-white tracking-wide">Gross Telemetry Stream Output</h3>\n        <p className="text-[10px] text-neutral-400 mt-1 font-mono">Channel: AWS-West-2 // Node clusters synced</p>\n      </div>\n      <div className="flex gap-2">\n        {["24h", "7d", "30d"].map((time, idx) => (\n          <button key={time} className={\`px-3 py-1 text-[10px] font-bold rounded-lg transition-all \${idx === 1 ? "bg-blue-600 text-white" : "bg-neutral-900 border border-white/5 text-neutral-400 hover:text-white"}\`}>{time}</button>\n        ))}\n      </div>\n    </div>\n    <div className="w-full h-64 bg-neutral-950/40 rounded-xl border border-white/5 flex items-center justify-center p-4 relative overflow-hidden">\n      <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">\n        <defs>\n          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">\n            <stop offset="0%" stopColor="#2563eb" stopOpacity="0.3"/>\n            <stop offset="100%" stopColor="#2563eb" stopOpacity="0.0"/>\n          </linearGradient>\n        </defs>\n        <path d="M 0 80 Q 20 40, 40 60 T 80 20 T 100 30 L 100 100 L 0 100 Z" fill="url(#areaGrad)" />\n        <path d="M 0 80 Q 20 40, 40 60 T 80 20 T 100 30" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" />\n      </svg>\n      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">\n        <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest bg-neutral-950/80 px-4 py-2 border border-white/5 rounded-lg">Realtime Stream Vector Visualizer</span>\n      </div>\n    </div>\n  </div>\n`,
    "Ledger Table": `  {/*  PREMIUM SECURITY TRANSACTION LEDGER TABLE */}\n  <div className="bg-[#0b0f19] border border-white/5 rounded-2xl p-6 shadow-2xl transition-all duration-300 hover:border-white/10">\n    <div className="flex justify-between items-center mb-6">\n      <div>\n        <h3 className="text-sm font-bold text-white tracking-wide">Client Access Audit Log</h3>\n        <p className="text-[10px] text-neutral-400 mt-1 font-mono">Secure telemetry rows certified via Cloud Atlas Grid</p>\n      </div>\n      <button className="px-4 py-2 bg-neutral-900 hover:bg-neutral-800 text-white font-bold rounded-lg text-[10px] border border-white/5 transition-all">Filter Activity</button>\n    </div>\n    <div className="overflow-x-auto rounded-xl border border-white/5 bg-neutral-950/20">\n      <table className="w-full text-left border-collapse">\n        <thead>\n          <tr className="border-b border-white/5 bg-white/[0.01]">\n            {["OPERATOR", "SESSION HASH", "INGRESS TIME", "STATUS"].map(th => (\n              <th key={th} className="px-6 py-4 text-[10px] font-bold text-neutral-400 tracking-wider font-mono">{th}</th>\n            ))}\n          </tr>\n        </thead>\n        <tbody className="divide-y divide-white/5">\n          {[\n            { name: "Cybershield Admin", hash: "0x8fa92...e1a2", time: "2026-08-03 17:10 IST", status: "Verified", color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" },\n            { name: "Visual Ingress Engine", hash: "0x3bc1e...88ab", time: "2026-08-03 17:08 IST", status: "Verified", color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" },\n            { name: "External Web Node", hash: "0xfbc2a...19e0", time: "2026-08-03 17:05 IST", status: "Attention", color: "text-amber-400 bg-amber-500/10 border-amber-500/20" }\n          ].map((row, idx) => (\n            <tr key={idx} className="hover:bg-white/[0.01] transition-colors duration-150">\n              <td className="px-6 py-4 text-xs font-bold text-white">{row.name}</td>\n              <td className="px-6 py-4 text-xs font-mono text-neutral-400">{row.hash}</td>\n              <td className="px-6 py-4 text-xs text-neutral-500">{row.time}</td>\n              <td className="px-6 py-4 text-xs">\n                <span className={\`px-2.5 py-1 rounded-md text-[9px] font-bold border \${row.color}\`}>{row.status}</span>\n              </td>\n            </tr>\n          ))}\n        </tbody>\n      </table>\n    </div>\n  </div>\n`,
    "CTA Button": `  {/*  PREMIUM CALL-TO-ACTION PROMOTION BANNER */}\n  <div className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 flex flex-col md:flex-row justify-between items-center gap-6 shadow-2xl my-4 hover:shadow-blue-500/10 transition-all duration-300 border border-white/10">\n    <div>\n      <h3 className="text-lg font-black text-white">Scale Neural Layout Pipeline Metrics</h3>\n      <p className="text-xs text-blue-100 mt-1">Direct deployment integration active. Compile components instantly.</p>\n    </div>\n    <div className="flex gap-3 w-full md:w-auto">\n      <button className="flex-1 md:flex-none px-6 py-3 bg-white text-blue-600 font-bold hover:bg-neutral-100 transition-all rounded-xl text-xs shadow-lg">Integrate API view</button>\n      <button className="flex-1 md:flex-none px-6 py-3 bg-neutral-900/40 text-white font-bold hover:bg-neutral-900/60 transition-all rounded-xl text-xs border border-white/10">Read Docs</button>\n    </div>\n  </div>\n`,
    "promo-carousel-banner": `  {/*  PROMOTIONAL CAROUSEL BANNER */}\n  <div className="w-full bg-gradient-to-r from-purple-900/40 to-pink-900/40 border border-purple-500/20 rounded-2xl p-8 text-center my-4">\n    <h2 className="text-xl font-bold text-white mb-2">Exclusive AI Telemetry Feature Pack Active</h2>\n    <p className="text-xs text-neutral-400">Scale neural inference bounds dynamically via cloud sync channels.</p>\n  </div>\n`,
    "product-card-item-left": `  {/*  PRODUCT GRID DISPLAY LEFT */}\n  <div className="flex-1 bg-white/[0.01] border border-white/5 rounded-xl p-4">\n    <div className="aspect-square bg-neutral-950 rounded-lg mb-3" />\n    <div className="h-4 w-2/3 bg-white/10 rounded mb-1" />\n    <div className="h-3 w-1/3 bg-white/5 rounded" />\n  </div>\n`,
    "product-card-item-right": `  {/*  PRODUCT GRID DISPLAY RIGHT */}\n  <div className="flex-1 bg-white/[0.01] border border-white/5 rounded-xl p-4">\n    <div className="aspect-square bg-neutral-950 rounded-lg mb-3" />\n    <div className="h-4 w-2/3 bg-white/10 rounded mb-1" />\n    <div className="h-3 w-1/3 bg-white/5 rounded" />\n  </div>\n`,
    "footer-section": `  {/*  FOOTER UTILITY BARS */}\n  <footer className="w-full py-8 px-6 bg-neutral-950/80 border-t border-white/5 flex items-center justify-between text-neutral-500 text-xs mt-12">\n    <span>&copy; 2026 SiteSense.AI. All rights reserved.</span>\n    <div className="flex gap-4"><span>Terms</span><span>Privacy</span></div>\n  </footer>\n`,
    "sidebar-navigation-menu": `  {/*  SIDEBAR NAVIGATION DRAWER */}\n  <aside className="w-64 border-r border-white/5 bg-[#0b0f19] p-6 flex flex-col gap-4">\n    <div className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Workspace Menu</div>\n    <div className="space-y-2">\n      {["Dashboard", "Audits", "Database", "Model Run"].map(item => (\n        <div key={item} className="px-3 py-2 hover:bg-white/5 rounded-lg text-xs cursor-pointer text-white">{item}</div>\n      ))}\n    </div>\n  </aside>\n`,
    "login-form-container": `  {/*  PORTAL ENTRY LOGIN FORM */}\n  <div className="max-w-md mx-auto bg-[#0b0f19] border border-white/5 rounded-2xl p-8 shadow-2xl my-8">\n    <h3 className="text-lg font-bold text-white mb-6">Access SiteSense Control Panel</h3>\n    <div className="space-y-4">\n      <input type="email" placeholder="Operator email address" className="w-full px-4 py-2 bg-neutral-950 border border-white/10 rounded-lg text-xs" />\n      <input type="password" placeholder="System passkey" className="w-full px-4 py-2 bg-neutral-950 border border-white/10 rounded-lg text-xs" />\n      <button className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xs">Verify Telemetry Access</button>\n    </div>\n  </div>\n`,
    "video-player-frame": `  {/*  MULTIMEDIA STREAM MONITOR FRAME */}\n  <div className="aspect-video w-full bg-neutral-905 border border-white/5 rounded-2xl flex items-center justify-center relative overflow-hidden my-4">\n    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />\n    <span className="text-xs text-neutral-500 font-mono z-10">CCTV Telemetry Intake Live Stream // 1080p 60fps</span>\n  </div>\n`,
    "pagination-control-bar": `  {/*  PAGE REGISTRY CONTROL INDEX */}\n  <div className="flex justify-center items-center gap-2 py-4 bg-white/[0.01] border border-white/5 rounded-xl my-4">\n    <button className="px-3 py-1 bg-white/5 text-xs text-white rounded">Prev</button>\n    <span className="text-xs text-neutral-400">Page 1 of 5</span>\n    <button className="px-3 py-1 bg-white/5 text-xs text-white rounded">Next</button>\n  </div>\n`,
    "text-heading-hero": `  {/*  SYSTEM HERO HEADLINES HEADER */}\n  <div className="py-12 text-center">\n    <h1 className="text-4xl font-black text-white tracking-tight mb-3">INTELLIGENT UI COMPONENT TELEMETRY</h1>\n    <p className="text-sm text-neutral-400 max-w-xl mx-auto">Analyze visual structures and compile component layouts dynamically in real-time.</p>\n  </div>\n`
  };

  // Map of labels to deficiency templates
  const suggestionsMap = {
    "Navbar Grid": {
      group: "navbar",
      category: "Navigation",
      severity: "Critical",
      confidence: 96,
      uxImprovement: "+18%",
      color: "#ef4444",
      text: "Insufficient vertical touch padding layout parameters caught on search vectors.",
      suggestion: "Increase navigation padding parameters to 'py-3.5' cleanly."
    },
    "navigation-search-bar": {
      group: "navbar",
      category: "Navigation",
      severity: "Warning",
      confidence: 92,
      uxImprovement: "+8%",
      color: "#f59e0b",
      text: "Search bar input lacks explicit ARIA label attributes for screen readers.",
      suggestion: "Inject 'aria-label=\"Search site content\"' to input elements."
    },
    "KPI Cards Grid": {
      group: "cards",
      category: "Cards",
      severity: "Warning",
      confidence: 94,
      uxImprovement: "+12%",
      color: "#f59e0b",
      text: "4-column grid displaying layout counters lacking explicit mobile wrap hooks.",
      suggestion: "Enforce uniform baseline layout constraints using grid-cols-1 md:grid-cols-4 rules."
    },
    "Line Chart": {
      group: "cards",
      category: "Cards",
      severity: "Info",
      confidence: 89,
      uxImprovement: "+6%",
      color: "#3b82f6",
      text: "Secondary timeline line graph metrics fall slightly below contrast index thresholds.",
      suggestion: "Modify grid legend element strings color to solid slate-600 variables safely."
    },
    "Ledger Table": {
      group: "cards",
      category: "Cards",
      severity: "Warning",
      confidence: 91,
      uxImprovement: "+14%",
      color: "#f59e0b",
      text: "Transaction secure grid layers missing implicit overflow wrap containers.",
      suggestion: "Wrap active framework table tables inside modern shadow metrics properties."
    },
    "CTA Button": {
      group: "footer",
      category: "Buttons",
      severity: "Critical",
      confidence: 97,
      uxImprovement: "+22%",
      color: "#ef4444",
      text: "Bulk export button layout target parameters bound restricts fluid viewports bounds.",
      suggestion: "Inject standard dynamic padding bounds constants 'px-5 py-2.5 font-bold'."
    },
    "promo-carousel-banner": {
      group: "banner",
      category: "Cards",
      severity: "Warning",
      confidence: 93,
      uxImprovement: "+9%",
      color: "#f59e0b",
      text: "Promotional banner carousel uses fast transition durations that violate visual accessibility rules.",
      suggestion: "Enforce CSS transitions above '500ms' or provide play/pause triggers."
    },
    "product-card-item-left": {
      group: "cards",
      category: "Cards",
      severity: "Info",
      confidence: 95,
      uxImprovement: "+4%",
      color: "#3b82f6",
      text: "Product thumbnail image elements lack explicit fallback alternate text values.",
      suggestion: "Ensure alternate tags contain descriptive details: 'alt=\"product image\"'."
    },
    "product-card-item-right": {
      group: "cards",
      category: "Cards",
      severity: "Info",
      confidence: 94,
      uxImprovement: "+4%",
      color: "#3b82f6",
      text: "Right margin boundary offsets break alignment metrics on smaller fluid grids.",
      suggestion: "Remove absolute padding bounds and use dynamic auto-grid spacing."
    },
    "footer-section": {
      group: "footer",
      category: "Spacing",
      severity: "Warning",
      confidence: 90,
      uxImprovement: "+11%",
      color: "#f59e0b",
      text: "Footer links are grouped too closely, increasing touch target error rates on mobile viewports.",
      suggestion: "Add gap or margins between anchor elements ('space-x-4' or similar utility)."
    },
    "sidebar-navigation-menu": {
      group: "navbar",
      category: "Navigation",
      severity: "Warning",
      confidence: 91,
      uxImprovement: "+15%",
      color: "#f59e0b",
      text: "Sidebar menu lacks toggle state button landmarks on small screen width media queries.",
      suggestion: "Add a sliding menu button using simple hamburger icon components."
    },
    "login-form-container": {
      group: "cards",
      category: "Forms",
      severity: "Critical",
      confidence: 96,
      uxImprovement: "+16%",
      color: "#ef4444",
      text: "Sign-in portal inputs miss implicit autocomplete hints for user password managers.",
      suggestion: "Inject 'autocomplete=\"current-password\"' tag properties to password forms."
    },
    "video-player-frame": {
      group: "cards",
      category: "Cards",
      severity: "Info",
      confidence: 88,
      uxImprovement: "+5%",
      color: "#3b82f6",
      text: "Video frame player components lack custom keyboard media action keybinds.",
      suggestion: "Add spacebar and arrow navigation handlers inside React audio/video wrappers."
    },
    "pagination-control-bar": {
      group: "footer",
      category: "Spacing",
      severity: "Info",
      confidence: 87,
      uxImprovement: "+7%",
      color: "#3b82f6",
      text: "Pagination links are indexed numerically without accessibility labels.",
      suggestion: "Ensure page links contain clear title tag attributes."
    },
    "text-heading-hero": {
      group: "navbar",
      category: "Typography",
      severity: "Warning",
      confidence: 93,
      uxImprovement: "+10%",
      color: "#f59e0b",
      text: "Main hero text is formatted as h1 but font weights are too low for contrast guidelines.",
      suggestion: "Switch styles to 'font-extrabold text-white tracking-tight' classes."
    }
  };

  const buildDynamicSourceCode = (mode) => {
    let codeBlocks = "";

    if (detectedElements && detectedElements.length > 0) {
      const usedLabels = new Set();
      detectedElements.forEach(element => {
        const label = element.label;
        if (!usedLabels.has(label)) {
          const codeBlock = componentCodeMap[label] || `  {/* Detected: ${label} */}\n  <div className="p-4 border border-white/5 rounded-xl bg-white/[0.01] text-xs">${label} Component</div>\n`;
          codeBlocks += codeBlock;
          usedLabels.add(label);
        }
      });
    } else {
      codeBlocks = `  {/* No Active Layout Elements Loaded */}\n  <div className="p-8 text-center text-neutral-500 font-mono text-xs">Upload a layout screenshot on Vision Analyzer to compile code components.</div>\n`;
    }

    if (mode === "Half") {
      return `import React from 'react';\n\nexport default function PartialComponentView() {\n  return (\n    <div className="w-full max-w-7xl mx-auto p-6 bg-neutral-950 text-white rounded-2xl border border-white/5 flex flex-col gap-4">\n${codeBlocks}    </div>\n  );\n}`;
    }

    return `import React from 'react';\n\nexport default function FullScaleWorkspaceView() {\n  return (\n    <div className="min-h-screen bg-neutral-950 text-white p-6 flex flex-col">\n      <div className="max-w-7xl mx-auto flex flex-col gap-6 w-full flex-grow">\n${codeBlocks}      </div>\n    </div>\n  );\n}`;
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

  const getDeficiencies = () => {
    const list = [];
    let sourceElements = detectedElements;
    if (!sourceElements || sourceElements.length === 0) {
      sourceElements = [];
    }

    sourceElements.forEach((element, index) => {
      const label = element.label;
      const config = suggestionsMap[label];
      if (config) {
        list.push({
          id: `def-${index}-${label}`,
          label: label,
          category: config.category || "Cards",
          severity: config.severity || "Warning",
          color: config.color || "#f59e0b",
          confidence: element.confidence || config.confidence || 94,
          uxImprovement: config.uxImprovement || "+12%",
          text: config.text,
          suggestion: config.suggestion
        });
      }
    });

    return list;
  };

  const allRawDeficiencies = getDeficiencies();

  // Tab counters helper
  const tabList = ["All", "Navigation", "Buttons", "Forms", "Cards", "Typography", "Spacing", "Accessibility", "Color", "Mobile"];
  const getTabCounts = () => {
    const counts = {};
    tabList.forEach(t => {
      counts[t] = 0;
    });

    allRawDeficiencies.forEach(def => {
      counts["All"]++;
      if (counts[def.category] !== undefined) {
        counts[def.category]++;
      }
    });
    return counts;
  };

  const tabCounts = getTabCounts();

  const filteredDeficiencies = allRawDeficiencies
    .filter(def => {
      // 1. Ignore Filter
      if (ignoredIssues.has(def.id)) return false;

      // 2. Tab Filter
      if (activeCategoryFilter !== "All" && def.category !== activeCategoryFilter) return false;

      // 3. Severity Filter
      if (severityFilter !== "All" && def.severity !== severityFilter) return false;

      // 4. Search Filter
      if (searchQuery.trim() !== "") {
        const query = searchQuery.toLowerCase();
        const matchesLabel = def.label.toLowerCase().includes(query);
        const matchesText = def.text.toLowerCase().includes(query);
        const matchesSuggestion = def.suggestion.toLowerCase().includes(query);
        if (!matchesLabel && !matchesText && !matchesSuggestion) return false;
      }

      return true;
    })
    .sort((a, b) => {
      if (sortBy === "Severity") {
        const severityWeight = { "Critical": 3, "Warning": 2, "Info": 1 };
        return severityWeight[b.severity] - severityWeight[a.severity];
      }
      if (sortBy === "Confidence") {
        return b.confidence - a.confidence;
      }
      if (sortBy === "Element Type") {
        return a.label.localeCompare(b.label);
      }
      return 0;
    });

  const [expandedIssues, setExpandedIssues] = useState(new Set());

  // Auto-expand visible suggestions when active tab filter or query changes
  useEffect(() => {
    const visibleIds = filteredDeficiencies.map(d => d.id);
    setExpandedIssues(new Set(visibleIds));
  }, [activeCategoryFilter, searchQuery, severityFilter]);

  const toggleExpandIssue = (id) => {
    setExpandedIssues(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleIgnoreIssue = (id) => {
    setIgnoredIssues(prev => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };


  const criticalCount = allRawDeficiencies.filter(d => d.severity === "Critical").length;
  const warningCount = allRawDeficiencies.filter(d => d.severity === "Warning").length;
  const infoCount = allRawDeficiencies.filter(d => d.severity === "Info").length;
  const passedChecksCount = 28;

  const handleSaveAudit = () => {
    const screenshot = localStorage.getItem("siteSense_screenshot") || scannedImage;
    const elements = localStorage.getItem("siteSense_detected_elements") || JSON.stringify(detectedElements);
    const cls = localStorage.getItem("siteSense_classification") || classification;
    const desc = localStorage.getItem("siteSense_ux_description") || "";

    if (!screenshot && (!detectedElements || detectedElements.length === 0)) {
      return;
    }

    const existing = JSON.parse(localStorage.getItem("siteSense_local_history") || "[]");
    const newRecord = {
      record_id: `local_${Date.now()}`,
      image_name: screenshot || "",
      original_name: screenshot ? (screenshot.startsWith("data:") ? "Custom Image Upload" : screenshot.split("/").pop()) : "Scan Layout Record",
      page_classification: cls || "Layout Matrix",
      ux_description: desc || "YOLOv8 + Vision Transformer layout analysis session.",
      detected_elements: typeof elements === "string" ? JSON.parse(elements) : (elements || []),
      timestamp: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
      source: "local"
    };

    existing.unshift(newRecord);
    localStorage.setItem("siteSense_local_history", JSON.stringify(existing.slice(0, 50)));

    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleNewAudit = () => {
    const screenshot = localStorage.getItem("siteSense_screenshot");
    const elements = localStorage.getItem("siteSense_detected_elements");
    const cls = localStorage.getItem("siteSense_classification");
    const desc = localStorage.getItem("siteSense_ux_description");

    if (screenshot || elements) {
      const existing = JSON.parse(localStorage.getItem("siteSense_local_history") || "[]");
      existing.unshift({
        record_id: `local_${Date.now()}`,
        image_name: screenshot || "",
        original_name: screenshot ? screenshot.split("/").pop() : "Custom Upload",
        page_classification: cls || "Unknown Layout",
        ux_description: desc || "",
        detected_elements: elements ? JSON.parse(elements) : [],
        timestamp: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
        source: "local"
      });
      localStorage.setItem("siteSense_local_history", JSON.stringify(existing.slice(0, 50)));
    }

    ["siteSense_screenshot", "siteSense_detected_elements",
      "siteSense_classification", "siteSense_ux_description"].forEach(k => {
        localStorage.removeItem(k);
        sessionStorage.removeItem(k);
      });

    setDetectedElements([]);
    setLiveCount(0);
    setScannedImage("");
    setClassification("");
    setShowNewAuditModal(false);
    navigate("/dashboard");
  };

  // Dynamically calculate scores based on audit telemetry
  const calculatedHealthScore = Math.max(75, 100 - (criticalCount * 5) - (warningCount * 2));

  const accessibilityIssuesCount = allRawDeficiencies.filter(d => d.category === "Accessibility" || d.text.toLowerCase().includes("accessibility") || d.text.toLowerCase().includes("contrast") || d.text.toLowerCase().includes("aria")).length;
  const consistencyIssuesCount = allRawDeficiencies.filter(d => d.category === "Spacing" || d.category === "Typography" || d.text.toLowerCase().includes("grid") || d.text.toLowerCase().includes("align")).length;
  const performanceIssuesCount = allRawDeficiencies.filter(d => d.category === "Mobile" || d.category === "Color" || d.text.toLowerCase().includes("load") || d.text.toLowerCase().includes("optimize")).length;

  const calculatedAccessibilityScore = Math.max(70, 100 - (accessibilityIssuesCount * 4));
  const calculatedConsistencyScore = Math.max(75, 100 - (consistencyIssuesCount * 5));
  const calculatedPerformanceScore = Math.max(80, 100 - (performanceIssuesCount * 6));

  return (
    <div style={{ backgroundColor: "#030712", color: "#f3f4f6", minHeight: "100vh", fontFamily: "'Outfit', 'Inter', sans-serif" }}>

      {/* GLOBAL HEADER BAR CONTINUITY */}
      <MenuHeader />

      <div style={{ maxWidth: "1500px", margin: "0 auto", padding: "32px 24px", display: "flex", flexDirection: "column", gap: "24px", boxSizing: "border-box" }}>

        {/* PAGE TOP BAR: Title + Save Audit + New Audit */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: scannedImage ? "#10b981" : "#6b7280", display: "inline-block", boxShadow: scannedImage ? "0 0 6px #10b981" : "none" }} />
              <span style={{ fontSize: "11px", fontFamily: "monospace", color: scannedImage ? "#10b981" : "#6b7280", fontWeight: "700" }}>
                {scannedImage ? "ACTIVE SCAN SESSION" : "NO ACTIVE SESSION"}
              </span>
            </div>
            <h1 style={{ fontSize: "22px", fontWeight: "900", color: "#ffffff", margin: 0 }}>YOLOv8 Detection Workspace</h1>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            {/* Save Audit Button */}
            {scannedImage && (
              <button
                onClick={handleSaveAudit}
                disabled={saveSuccess}
                style={{
                  display: "flex", alignItems: "center", gap: "8px",
                  backgroundColor: saveSuccess ? "rgba(16,185,129,0.15)" : "rgba(16,185,129,0.1)",
                  border: saveSuccess ? "1px solid rgba(16,185,129,0.5)" : "1px solid rgba(16,185,129,0.3)",
                  color: saveSuccess ? "#10b981" : "#34d399",
                  padding: "11px 22px", borderRadius: "12px",
                  fontSize: "13px", fontWeight: "800", cursor: "pointer",
                  transition: "all 0.2s ease", whiteSpace: "nowrap",
                  fontFamily: "'Outfit', 'Inter', sans-serif",
                  boxShadow: saveSuccess ? "0 0 25px rgba(16,185,129,0.3)" : "0 0 15px rgba(16,185,129,0.1)"
                }}
                onMouseEnter={(e) => {
                  if (!saveSuccess) {
                    e.currentTarget.style.backgroundColor = "rgba(16,185,129,0.2)";
                    e.currentTarget.style.borderColor = "rgba(16,185,129,0.6)";
                    e.currentTarget.style.boxShadow = "0 0 25px rgba(16,185,129,0.3)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!saveSuccess) {
                    e.currentTarget.style.backgroundColor = "rgba(16,185,129,0.1)";
                    e.currentTarget.style.borderColor = "rgba(16,185,129,0.3)";
                    e.currentTarget.style.boxShadow = "0 0 15px rgba(16,185,129,0.1)";
                  }
                }}
              >
                {saveSuccess ? (
                  <>
                    <BookmarkCheck style={{ width: "16px", height: "16px", color: "#10b981" }} />
                    ✓ Saved to History!
                  </>
                ) : (
                  <>
                    <Save style={{ width: "16px", height: "16px" }} />
                    Save Audit
                  </>
                )}
              </button>
            )}

            {/* New Audit Button */}
            <button
              onClick={() => scannedImage ? setShowNewAuditModal(true) : navigate("/dashboard")}
              style={{
                display: "flex", alignItems: "center", gap: "8px",
                background: "linear-gradient(135deg, rgba(37,99,235,0.2), rgba(168,85,247,0.2))",
                border: "1px solid rgba(168,85,247,0.4)",
                color: "#c084fc", padding: "11px 22px", borderRadius: "12px",
                fontSize: "13px", fontWeight: "800", cursor: "pointer",
                transition: "all 0.2s ease", whiteSpace: "nowrap",
                fontFamily: "'Outfit', 'Inter', sans-serif",
                boxShadow: "0 0 20px rgba(168,85,247,0.15)"
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "linear-gradient(135deg, rgba(37,99,235,0.35), rgba(168,85,247,0.35))"; e.currentTarget.style.boxShadow = "0 0 30px rgba(168,85,247,0.3)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "linear-gradient(135deg, rgba(37,99,235,0.2), rgba(168,85,247,0.2))"; e.currentTarget.style.boxShadow = "0 0 20px rgba(168,85,247,0.15)"; }}
            >
              <PlusCircle style={{ width: "16px", height: "16px" }} />
              New Audit
            </button>
          </div>
        </div>

        {/* WORKSPACE DETECTOR GRID */}
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "24px", width: "100%", boxSizing: "border-box", alignItems: "start" }}>

          {/* LEFT COLUMN: CodePreview Sandbox Panel */}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>

            {/* 🖼️ SCANNED IMAGE PANEL WITH BOUNDING BOXES */}
            <div style={{ backgroundColor: "#0b0f19", border: "1px solid rgba(255, 255, 255, 0.06)", borderRadius: "18px", overflow: "hidden", boxShadow: "0 10px 30px -10px rgba(0,0,0,0.7)" }}>
              {/* Panel header with toggle */}
              <div style={{ backgroundColor: "rgba(255,255,255,0.02)", borderBottom: "1px solid rgba(255,255,255,0.05)", padding: "14px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <ScanLine style={{ color: "#a855f7", width: "16px", height: "16px" }} />
                  <span style={{ fontSize: "12px", fontFamily: "monospace", color: "#cdd6f4", fontWeight: "700" }}>YOLOV8_SCAN // detected_output.png</span>
                </div>
                <div style={{ display: "flex", gap: "6px" }}>
                  <button
                    onClick={() => setActiveView("image")}
                    style={{ backgroundColor: activeView === "image" ? "rgba(168,85,247,0.2)" : "transparent", border: activeView === "image" ? "1px solid rgba(168,85,247,0.5)" : "1px solid rgba(255,255,255,0.08)", color: activeView === "image" ? "#c084fc" : "#9ca3af", padding: "5px 12px", borderRadius: "8px", fontSize: "11px", cursor: "pointer", fontFamily: "monospace", fontWeight: "700" }}
                  >
                    🖼 Scan View
                  </button>
                  <button
                    onClick={() => setActiveView("code")}
                    style={{ backgroundColor: activeView === "code" ? "rgba(59,130,246,0.2)" : "transparent", border: activeView === "code" ? "1px solid rgba(59,130,246,0.5)" : "1px solid rgba(255,255,255,0.08)", color: activeView === "code" ? "#60a5fa" : "#9ca3af", padding: "5px 12px", borderRadius: "8px", fontSize: "11px", cursor: "pointer", fontFamily: "monospace", fontWeight: "700" }}
                  >
                    &lt;/&gt; Code View
                  </button>
                </div>
              </div>

              {/* Image with bounding boxes */}
              {activeView === "image" && (
                <div style={{ padding: "20px", minHeight: "360px", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column", gap: "16px" }}>
                  {scannedImage ? (
                    <>
                      {/* Metadata strip */}
                      <div style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px", flexWrap: "wrap", gap: "8px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <span style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "#10b981", display: "inline-block", boxShadow: "0 0 6px #10b981" }} />
                          <span style={{ fontSize: "11px", fontFamily: "monospace", color: "#10b981", fontWeight: "700" }}>SCAN COMPLETE</span>
                        </div>
                        <div style={{ display: "flex", gap: "12px" }}>
                          <span style={{ fontSize: "10px", fontFamily: "monospace", color: "#6b7280", backgroundColor: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", padding: "3px 10px", borderRadius: "6px" }}>
                            {liveCount} elements detected
                          </span>
                          <span style={{ fontSize: "10px", fontFamily: "monospace", color: "#818cf8", backgroundColor: "rgba(129,140,248,0.06)", border: "1px solid rgba(129,140,248,0.15)", padding: "3px 10px", borderRadius: "6px" }}>
                            YOLOv8 + ViT
                          </span>
                        </div>
                      </div>

                      {/* Bounding box image */}
                      <div style={{ width: "100%", borderRadius: "14px", overflow: "hidden", border: "1px solid rgba(168,85,247,0.2)", boxShadow: "0 0 30px rgba(168,85,247,0.08)" }}>
                        <BoundingBoxView screenshot={scannedImage} boxes={detectedElements} />
                      </div>

                      {/* Classification label */}
                      <div style={{ width: "100%", backgroundColor: "rgba(37,99,235,0.06)", border: "1px solid rgba(37,99,235,0.15)", borderRadius: "10px", padding: "10px 14px", display: "flex", alignItems: "center", gap: "10px" }}>
                        <Eye style={{ width: "14px", height: "14px", color: "#3b82f6", flexShrink: 0 }} />
                        <span style={{ fontSize: "11px", fontFamily: "monospace", color: "#93c5fd" }}>{classification}</span>
                      </div>
                    </>
                  ) : (
                    <div style={{ textAlign: "center", padding: "40px 20px" }}>
                      <div style={{ width: "56px", height: "56px", borderRadius: "16px", backgroundColor: "rgba(168,85,247,0.08)", border: "1px solid rgba(168,85,247,0.15)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                        <ScanLine style={{ width: "24px", height: "24px", color: "#a855f7" }} />
                      </div>
                      <p style={{ fontSize: "13px", color: "#6b7280", margin: "0 0 6px" }}>No scan session found</p>
                      <p style={{ fontSize: "11px", color: "#4b5563", margin: 0, fontFamily: "monospace" }}>Upload an image on the Vision Analyzer and click Initialize Scan</p>
                    </div>
                  )}
                </div>
              )}

              {/* Code view */}
              {activeView === "code" && (
                <div style={{ padding: "20px", overflowX: "auto", maxHeight: "800px" }}>
                  <div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginBottom: "10px" }}>
                    <button onClick={handleCopyCode} style={{ backgroundColor: "transparent", border: "1px solid rgba(255,255,255,0.08)", color: copied ? "#10b981" : "#9ca3af", padding: "6px 12px", borderRadius: "8px", fontSize: "11px", cursor: "pointer", fontFamily: "monospace" }}>
                      {copied ? "Copied!" : "Copy Code"}
                    </button>
                    <button onClick={handleDownloadCodeFile} style={{ backgroundColor: "#ffffff", border: "none", color: "#030712", padding: "6px 12px", borderRadius: "8px", fontSize: "11px", cursor: "pointer", fontFamily: "monospace", fontWeight: "600" }}>
                      {downloading ? "Exporting..." : "Download .JSX"}
                    </button>
                  </div>
                  <pre style={{ margin: 0 }}><code style={{ fontFamily: "monospace", fontSize: "12px", color: "#a6adc8", whiteSpace: "pre-wrap" }}>{currentGeneratedSource}</code></pre>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN: Enterprise AI Auditing Panel */}
          <div style={{
            backgroundColor: "rgba(11, 15, 26, 0.4)",
            border: "1px solid rgba(255, 255, 255, 0.05)",
            borderRadius: "18px",
            padding: "28px",
            boxShadow: "0 20px 40px rgba(0,0,0,0.5), 0 0 40px rgba(99, 102, 241, 0.05)",
            backdropFilter: "blur(12px)"
          }}>

            {/* NO SCAN SESSION: Empty state */}
            {!scannedImage ? (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "480px", textAlign: "center", gap: "24px" }}>
                <div style={{ position: "relative", width: "90px", height: "90px" }}>
                  <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: "2px solid rgba(168,85,247,0.15)", animation: "auditPulse 2.5s ease-in-out infinite" }} />
                  <div style={{ position: "absolute", inset: "10px", borderRadius: "50%", border: "2px solid rgba(168,85,247,0.25)", animation: "auditPulse 2.5s ease-in-out infinite 0.4s" }} />
                  <div style={{ position: "absolute", inset: "20px", borderRadius: "50%", backgroundColor: "rgba(168,85,247,0.08)", border: "1px solid rgba(168,85,247,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Sparkles style={{ width: "22px", height: "22px", color: "#a855f7" }} />
                  </div>
                </div>
                <div>
                  <h3 style={{ fontSize: "17px", fontWeight: "900", color: "#ffffff", margin: "0 0 8px", letterSpacing: "-0.3px" }}>No Audit Data Available</h3>
                  <p style={{ fontSize: "13px", color: "#6b7280", margin: "0 0 6px", lineHeight: "1.7", maxWidth: "280px" }}>
                    Upload and scan an image first to generate the UI/UX audit report.
                  </p>
                  <p style={{ fontSize: "11px", color: "#4b5563", margin: 0, fontFamily: "monospace", lineHeight: "1.6" }}>
                    Vision Analyzer → Initialize Scan → View Report
                  </p>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", width: "100%", maxWidth: "260px" }}>
                  <button
                    onClick={() => navigate("/dashboard")}
                    style={{ padding: "12px 20px", borderRadius: "12px", background: "linear-gradient(135deg, #2563eb, #a855f7)", border: "none", color: "#ffffff", fontSize: "13px", fontWeight: "800", cursor: "pointer", boxShadow: "0 0 20px rgba(168,85,247,0.3)", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", transition: "all 0.2s", fontFamily: "'Outfit', 'Inter', sans-serif" }}
                    onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "0 0 30px rgba(168,85,247,0.5)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "0 0 20px rgba(168,85,247,0.3)"; }}
                  >
                    <ScanLine style={{ width: "15px", height: "15px" }} /> Go to Vision Analyzer
                  </button>
                </div>
                <style>{`@keyframes auditPulse { 0%,100%{transform:scale(1);opacity:.6} 50%{transform:scale(1.08);opacity:1} }`}</style>
              </div>
            ) : (<>

            {/* Header Section */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "20px", marginBottom: "28px", borderBottom: "1px solid rgba(255, 255, 255, 0.05)", paddingBottom: "24px", flexWrap: "wrap" }}>
              <div style={{ display: "flex", gap: "14px" }}>
                <div style={{ width: "42px", height: "42px", borderRadius: "12px", backgroundColor: "rgba(99, 102, 241, 0.1)", border: "1px solid rgba(99,102,241,0.2)", display: "flex", justifyContent: "center", alignItems: "center" }}>
                  <Sparkles style={{ width: "20px", height: "20px", color: "#818cf8" }} />
                </div>
                <div>
                  <h2 style={{ fontSize: "16px", fontWeight: "800", color: "#ffffff", margin: 0, tracking: "tight" }}>Automated UI/UX Audit Report</h2>
                  <p style={{ fontSize: "11px", color: "#94a3b8", marginTop: "4px", lineHeight: "1.4", maxWidth: "480px" }}>
                    AI-generated usability defects, accessibility violations, and design recommendations detected from webpage analysis.
                  </p>
                </div>
              </div>

              {/* Live Telemetry Info Strip */}
              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                <div style={{ textAlign: "right" }}>
                  <span style={{ fontSize: "9px", fontFamily: "monospace", color: "#6b7280", display: "block" }}>HEALTH SCORE</span>
                  <span style={{ fontSize: "18px", fontWeight: "900", color: "#10b981", fontFamily: "monospace" }}>{calculatedHealthScore}%</span>
                </div>
                <div style={{ width: "1px", height: "30px", backgroundColor: "rgba(255,255,255,0.08)", alignSelf: "center" }} />
                <div style={{ textAlign: "right" }}>
                  <span style={{ fontSize: "9px", fontFamily: "monospace", color: "#6b7280", display: "block" }}>CRITICAL / WARNING</span>
                  <span style={{ fontSize: "18px", fontWeight: "900", color: "#ffffff", fontFamily: "monospace" }}>
                    <span style={{ color: "#ef4444" }}>{criticalCount}</span> / <span style={{ color: "#f59e0b" }}>{warningCount}</span>
                  </span>
                </div>
                <div style={{ width: "1px", height: "30px", backgroundColor: "rgba(255,255,255,0.08)", alignSelf: "center" }} />
                <div style={{ textAlign: "right" }}>
                  <span style={{ fontSize: "9px", fontFamily: "monospace", color: "#6b7280", display: "block" }}>PASSED CHECKS</span>
                  <span style={{ fontSize: "18px", fontWeight: "900", color: "#3b82f6", fontFamily: "monospace" }}>{passedChecksCount}</span>
                </div>
              </div>
            </div>

            {/* Summary Analytics Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "16px", marginBottom: "28px" }}>
              {[
                { title: "Overall UI Score", val: `${calculatedHealthScore}%`, col: "#10b981", desc: "Global layout compliance", progress: calculatedHealthScore },
                { title: "Accessibility", val: `${calculatedAccessibilityScore}%`, col: "#a855f7", desc: "WCAG contrast bounds", progress: calculatedAccessibilityScore },
                { title: "Consistency", val: `${calculatedConsistencyScore}%`, col: "#3b82f6", desc: "Grid & style alignments", progress: calculatedConsistencyScore },
                { title: "Performance", val: `${calculatedPerformanceScore}%`, col: "#f97316", desc: "Mobile load parameters", progress: calculatedPerformanceScore }
              ].map((card, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.02)",
                    border: "1px solid rgba(255, 255, 255, 0.05)",
                    borderRadius: "14px",
                    padding: "16px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "10px",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
                    transition: "transform 0.2s ease, border-color 0.2s ease",
                    cursor: "default"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.borderColor = card.col + "40";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.05)";
                  }}
                >
                  <div style={{ display: "flex", justifycontent: "space-between", alignitems: "center" }}>
                    <span style={{ fontSize: "10px", fontWeight: "700", color: "#94a3b8", tracking: "wide" }}>{card.title}</span>
                    <div style={{ width: "20px", height: "20px", borderRadius: "50%", border: `2.5px solid ${card.col}30`, borderTop: `2.5px solid ${card.col}`, transform: "rotate(45deg)" }} />
                  </div>
                  <div>
                    <span style={{ fontSize: "20px", fontWeight: "900", color: "#ffffff", fontFamily: "monospace" }}>{card.val}</span>
                    <div style={{ height: "16px", width: "100%", marginTop: "6px" }}>
                      <svg viewBox="0 0 100 20" preserveAspectRatio="none" style={{ width: "100%", height: "100%" }}>
                        <path d={`M0,15 Q20,${idx * 3 + 2} 40,${15 - idx} T80,${8 + idx} T100,5`} fill="none" stroke={card.col} strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </div>
                  </div>
                  <span style={{ fontSize: "9px", color: "#6b7280" }}>{card.desc}</span>
                </div>
              ))}
            </div>

            {/* Category Tabs Row */}
            <div style={{ display: "flex", gap: "6px", marginBottom: "20px", overflowX: "auto", paddingBottom: "6px", borderBottom: "1px solid rgba(255, 255, 255, 0.03)" }}>
              {tabList.map((tab) => {
                const isActive = activeCategoryFilter === tab;
                const count = tabCounts[tab] || 0;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveCategoryFilter(tab)}
                    style={{
                      backgroundColor: isActive ? "rgba(99, 102, 241, 0.15)" : "transparent",
                      border: isActive ? "1px solid #818cf8" : "1px solid transparent",
                      color: isActive ? "#ffffff" : "#94a3b8",
                      padding: "6px 14px",
                      borderRadius: "9999px",
                      fontSize: "11px",
                      fontWeight: "700",
                      cursor: "pointer",
                      whiteSpace: "nowrap",
                      boxShadow: isActive ? "0 0 15px rgba(99, 102, 241, 0.15)" : "none",
                      transition: "all 0.15s ease"
                    }}
                  >
                    {tab} <span style={{ opacity: 0.5, fontSize: "9px", marginLeft: "2px" }}>({count})</span>
                  </button>
                );
              })}
            </div>

            {/* Search and Filters Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", marginBottom: "20px", flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", flex: 1, minWidth: "260px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", backgroundColor: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "10px", padding: "6px 12px", width: "100%" }}>
                  <Search style={{ width: "13px", height: "13px", color: "#6b7280" }} />
                  <input
                    type="text"
                    placeholder="Search issues, elements or recommendations..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{ backgroundColor: "transparent", border: "none", outline: "none", fontSize: "11px", color: "#ffffff", width: "100%" }}
                  />
                </div>

                <select
                  value={severityFilter}
                  onChange={(e) => setSeverityFilter(e.target.value)}
                  style={{ backgroundColor: "#0b0f19", border: "1px solid rgba(168, 85, 247, 0.3)", borderRadius: "10px", padding: "6px 12px", fontSize: "11px", color: "#ffffff", outline: "none", cursor: "pointer", fontFamily: "'Outfit', 'Inter', sans-serif" }}
                >
                  <option value="All" style={{ backgroundColor: "#0b0f19", color: "#ffffff" }}>All Severities</option>
                  <option value="Critical" style={{ backgroundColor: "#0b0f19", color: "#ffffff" }}>Critical Only</option>
                  <option value="Warning" style={{ backgroundColor: "#0b0f19", color: "#ffffff" }}>Warning Only</option>
                  <option value="Info" style={{ backgroundColor: "#0b0f19", color: "#ffffff" }}>Info Only</option>
                </select>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ fontSize: "11px", color: "#6b7280", fontFamily: "monospace" }}>Sort By:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  style={{ backgroundColor: "#0b0f19", border: "1px solid rgba(168, 85, 247, 0.3)", borderRadius: "10px", padding: "6px 12px", fontSize: "11px", color: "#ffffff", outline: "none", cursor: "pointer", fontFamily: "'Outfit', 'Inter', sans-serif" }}
                >
                  <option value="Severity" style={{ backgroundColor: "#0b0f19", color: "#ffffff" }}>Severity</option>
                  <option value="Confidence" style={{ backgroundColor: "#0b0f19", color: "#ffffff" }}>Confidence</option>
                  <option value="Element Type" style={{ backgroundColor: "#0b0f19", color: "#ffffff" }}>Element Type</option>
                </select>
            </div>
            </div>

            {/* Issue Cards Stack */}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {filteredDeficiencies.length > 0 ? (
                filteredDeficiencies.map((def) => {
                  const severityIcon = def.severity === "Critical" ? AlertCircle : def.severity === "Warning" ? AlertTriangle : Info;
                  const severityColor = def.severity === "Critical" ? "#ef4444" : def.severity === "Warning" ? "#f59e0b" : "#3b82f6";
                  const severityBG = def.severity === "Critical" ? "rgba(239, 68, 68, 0.1)" : def.severity === "Warning" ? "rgba(245, 158, 11, 0.1)" : "rgba(59, 130, 246, 0.1)";
                  const isExpanded = expandedIssues.has(def.id);

                  return (
                    <div
                      key={def.id}
                      style={{
                        backgroundColor: "rgba(255, 255, 255, 0.01)",
                        border: "1px solid rgba(255, 255, 255, 0.04)",
                        borderRadius: "16px",
                        padding: "20px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "14px",
                        boxShadow: "0 4px 30px rgba(0, 0, 0, 0.2)",
                        transition: "all 0.2s ease"
                      }}
                    >
                      {/* Top Badges / Accordion Trigger Bar */}
                      <div
                        onClick={() => toggleExpandIssue(def.id)}
                        style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px", cursor: "pointer" }}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <span style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                            fontSize: "9px",
                            fontFamily: "monospace",
                            fontWeight: "800",
                            textTransform: "uppercase",
                            backgroundColor: severityBG,
                            color: severityColor,
                            padding: "3px 10px",
                            borderRadius: "6px"
                          }}>
                            {def.severity}
                          </span>
                          <span style={{ fontSize: "11px", fontFamily: "monospace", color: "#94a3b8" }}>
                            Target Element: <strong style={{ color: "#ffffff" }}>{def.label}</strong>
                          </span>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <span style={{ fontSize: "10px", fontFamily: "monospace", color: "#6b7280" }}>
                            Confidence: <strong style={{ color: "#10b981" }}>{def.confidence}%</strong>
                          </span>
                          <span style={{ fontSize: "12px", color: "#818cf8" }}>{isExpanded ? "▲" : "▼"}</span>
                        </div>
                      </div>

                      {/* Explanation & Issue Details */}
                      <div onClick={() => toggleExpandIssue(def.id)} style={{ cursor: "pointer" }}>
                        <div style={{ fontSize: "13px", color: "#e2e8f0", lineHeight: "1.5", margin: 0, fontWeight: "600" }}>
                          {def.text}
                        </div>
                      </div>

                      {/* Accordion Collapsible Panel */}
                      {isExpanded && (
                        <div style={{ display: "flex", flexDirection: "column", gap: "14px", borderTop: "1px solid rgba(255,255,255,0.03)", paddingTop: "14px" }}>
                          <p style={{ fontSize: "11px", color: "#6b7280", margin: 0, lineHeight: "1.4" }}>
                            <strong>AI Audit Verdict:</strong> The analyzed layout structure vectors deviate from WCAG standards on mobile grids, degrading standard user touch pathways.
                          </p>

                          <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "16px", flexWrap: "wrap" }}>
                            {/* Impact Stats */}
                            <div style={{ backgroundColor: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)", borderRadius: "12px", padding: "12px", display: "flex", flexDirection: "column", gap: "8px" }}>
                              <div>
                                <span style={{ fontSize: "9px", color: "#6b7280", display: "block" }}>IMPACT</span>
                                <span style={{ fontSize: "11px", fontWeight: "700", color: def.severity === "Critical" ? "#ef4444" : "#f59e0b" }}>
                                  {def.severity === "Critical" ? "High Impact" : "Medium Impact"}
                                </span>
                              </div>
                              <div>
                                <span style={{ fontSize: "9px", color: "#6b7280", display: "block" }}>UX IMPROVEMENT</span>
                                <span style={{ fontSize: "12px", fontWeight: "900", color: "#10b981", fontFamily: "monospace" }}>{def.uxImprovement}</span>
                              </div>
                            </div>

                            {/* Recommendation */}
                            <div style={{ backgroundColor: "rgba(16, 185, 129, 0.03)", border: "1px solid rgba(16, 185, 129, 0.1)", borderRadius: "12px", padding: "12px", display: "flex", gap: "8px" }}>
                              <span style={{ fontSize: "14px", marginTop: "2px" }}>💡</span>
                              <div>
                                <span style={{ fontSize: "9px", color: "#10b981", fontWeight: "700", display: "block" }}>RECOMMENDED FIX</span>
                                <span style={{ fontSize: "11px", color: "#a7f3d0", lineHeight: "1.4", display: "block", marginTop: "2px" }}>
                                  {def.suggestion}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Action buttons */}
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", borderTop: "1px solid rgba(255,255,255,0.03)", paddingTop: "12px", flexWrap: "wrap" }}>
                            <div style={{ display: "flex", gap: "6px" }}>
                              <button
                                onClick={() => alert(`Details for ${def.label}:\n\nCategory: ${def.category}\nSeverity: ${def.severity}\nConfidence: ${def.confidence}%\n\nIssue:\n${def.text}\n\nFix:\n${def.suggestion}`)}
                                style={{ backgroundColor: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)", color: "#ffffff", padding: "6px 12px", borderRadius: "8px", fontSize: "10px", fontWeight: "700", cursor: "pointer" }}
                              >
                                View Details
                              </button>
                              <button
                                onClick={() => alert(`Fix accepted! Layout parameters updated for ${def.label}.`)}
                                style={{ backgroundColor: "#10b981", border: "none", color: "#030712", padding: "6px 16px", borderRadius: "8px", fontSize: "10px", fontWeight: "800", cursor: "pointer" }}
                              >
                                Accept
                              </button>
                              <button
                                onClick={() => {
                                  navigator.clipboard.writeText(componentCodeMap[def.label] || "");
                                  alert(`Code for ${def.label} copied to clipboard!`);
                                }}
                                style={{ backgroundColor: "rgba(99, 102, 241, 0.1)", border: "1px solid rgba(99, 102, 241, 0.2)", color: "#818cf8", padding: "6px 12px", borderRadius: "8px", fontSize: "10px", fontWeight: "700", cursor: "pointer" }}
                              >
                                Generate Code
                              </button>
                            </div>
                            <button
                              onClick={() => handleIgnoreIssue(def.id)}
                              style={{ backgroundColor: "transparent", border: "none", color: "#6b7280", cursor: "pointer", fontSize: "10px", fontWeight: "700" }}
                              onMouseEnter={(e) => e.currentTarget.style.color = "#ef4444"}
                              onMouseLeave={(e) => e.currentTarget.style.color = "#6b7280"}
                            >
                              Ignore
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              ) : (
                <div style={{
                  padding: "48px 24px",
                  textAlign: "center",
                  color: "#6b7280",
                  fontSize: "12px",
                  backgroundColor: "rgba(255,255,255,0.01)",
                  border: "1px solid rgba(255,255,255,0.04)",
                  borderRadius: "16px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "8px"
                }}>
                  <CheckCircle2 style={{ width: "24px", height: "24px", color: "#10b981" }} />
                  <strong>No audit issues found</strong>
                  <span>Try modifying your search queries or category filters.</span>
                </div>
              )}
            </div>

            </>)}

          </div>

        </div>

      </div>

      {/* ✨ NEW AUDIT CONFIRMATION MODAL */}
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
            <button
              onClick={() => setShowNewAuditModal(false)}
              style={{ position: "absolute", top: "16px", right: "16px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "50%", width: "32px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center", color: "#9ca3af", cursor: "pointer" }}
            >
              <X style={{ width: "16px", height: "16px" }} />
            </button>

            <div style={{ width: "60px", height: "60px", borderRadius: "18px", background: "linear-gradient(135deg, rgba(37,99,235,0.2), rgba(168,85,247,0.2))", border: "1px solid rgba(168,85,247,0.3)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "24px", boxShadow: "0 0 20px rgba(168,85,247,0.15)" }}>
              <PlusCircle style={{ width: "28px", height: "28px", color: "#c084fc" }} />
            </div>

            <h2 style={{ fontSize: "20px", fontWeight: "900", color: "#ffffff", margin: "0 0 10px", letterSpacing: "-0.3px" }}>Start a New Audit?</h2>
            <p style={{ fontSize: "13px", color: "#94a3b8", lineHeight: "1.7", margin: "0 0 8px" }}>
              Your current scan session will be <span style={{ color: "#c084fc", fontWeight: "700" }}>saved to History</span> before clearing.
            </p>
            <p style={{ fontSize: "12px", color: "#6b7280", lineHeight: "1.6", margin: "0 0 32px", fontFamily: "monospace", backgroundColor: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "10px", padding: "10px 14px" }}>
              📦 Detected elements · classification · image · UX description → stored in History & Database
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
                ✓ Save & Start New
              </button>
            </div>
          </div>
          <style>{`@keyframes modalPop { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }`}</style>
        </div>
      )}
    </div>
  );
}
