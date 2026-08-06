import React, { useState } from "react";
import { Cpu, Code } from "lucide-react";

export default function CodePreview({ classification, description, detectedElements }) {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [codeMode, setCodeMode] = useState("Full");

  const activeDisplayElements = detectedElements && detectedElements.length > 0 
    ? detectedElements : [{ label: "navigation-search-bar" }, { label: "promo-carousel-banner" }, { label: "product-card-item-left" }];

  const buildDynamicSourceCode = (mode, elements) => {
    let navbarStitch = "";
    let bannerStitch = "";
    let productGridStitch = "";
    let footerStitch = "";

    elements.forEach((el) => {
      if (el.label.includes("navigation")) {
        navbarStitch = `  {/*  NAVIGATION LAYER */}\n  <nav className="w-full h-16 border border-white/5 bg-white/[0.02] backdrop-blur-md rounded-xl flex items-center px-6 justify-between shadow-lg">\n    <span className="text-xs font-mono text-purple-400 font-bold">SITESENSE.AI</span>\n    <div className="w-1/3 h-9 bg-neutral-900 border border-white/10 rounded-lg" />\n  </nav>\n\n`;
      } else if (el.label.includes("banner") || el.label.includes("carousel")) {
        bannerStitch = `  {/*  ENGAGEMENT LAYER */}\n  <div className="w-full h-64 bg-gradient-to-r from-purple-500/10 to-indigo-500/5 border border-purple-500/10 rounded-2xl flex flex-col items-center justify-center p-6 shadow-xl">\n    <h2 className="text-lg font-bold text-white mb-2">Campaign Deck Active</h2>\n  </div>\n\n`;
      } else if (el.label.includes("footer")) {
        footerStitch = `  {/*  COMPLIANCE SECURE FOOTER BLOCK */}\n  <footer className="w-full h-16 border-t border-white/5 flex items-center justify-between text-xs text-neutral-500 px-2 mt-auto">\n    <span>© 2026 SiteSense Automated Compliance Matrix. All rights reserved.</span>\n  </footer>\n\n`;
      } else {
        productGridStitch += `    {/*  PRODUCT OBJECT COMPONENT */}\n    <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-4 flex flex-col gap-4 shadow-md">\n      <div className="w-full aspect-square bg-neutral-900 rounded-xl" />\n      <div className="h-4 w-2/3 bg-neutral-800 rounded" />\n    </div>\n\n`;
      }
    });

    if (mode === "Half") {
      return `import React from 'react';\n\nexport default function PartialLayoutView() {\n  return (\n    <div className="w-full max-w-7xl mx-auto p-6 space-y-6 bg-neutral-950 text-white border border-white/5 rounded-2xl">\n${navbarStitch}${bannerStitch}    </div>\n  );\n}`;
    }

    if (mode === "Full") {
      const standardGrid = productGridStitch || `    <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-4 h-64" />\n`;
      return `import React from 'react';\n\nexport default function FullScaleApplicationWorkspace() {\n  return (\n    <div className="min-h-screen bg-neutral-950 text-white p-6 flex flex-col">\n      <div className="max-w-7xl mx-auto flex flex-col gap-8 w-full flex-grow">\n${navbarStitch}${bannerStitch}        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">\n${standardGrid}        </div>\n${footerStitch}      </div>\n    </div>\n  );\n}`;
    }
  };
  const currentGeneratedSource = buildDynamicSourceCode(codeMode, activeDisplayElements);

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
    downloadLink.download = `sitesense_${codeMode.toLowerCase()}_layout.jsx`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
    setTimeout(() => setDownloading(false), 1500);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      
      <div style={{ backgroundColor: "rgba(11, 15, 26, 0.4)", border: "1px solid rgba(255, 255, 255, 0.05)", borderRadius: "14px", padding: "20px", backdropFilter: "blur(8px)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
          <Cpu style={{ color: "#a855f7", width: "14px", height: "14px" }} />
          <span style={{ fontSize: "11px", fontFamily: "monospace", color: "#a855f7", fontWeight: "700" }}>AI TELEMETRY MATRICES LOG</span>
        </div>
        <h3 style={{ fontSize: "15px", fontWeight: "700", color: "#ffffff", margin: "0", fontFamily: "monospace" }}>{classification}</h3>
      </div>

      <div style={{ backgroundColor: "#0b0f19", border: "1px solid rgba(255, 255, 255, 0.06)", borderRadius: "14px", overflow: "hidden" }}>
        <div style={{ backgroundColor: "rgba(255, 255, 255, 0.02)", borderBottom: "1px solid rgba(255, 255, 255, 0.05)", padding: "10px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <Code style={{ color: "#89b4fa", width: "14px", height: "14px" }} />
            <span style={{ fontSize: "11px", fontFamily: "monospace", color: "#cdd6f4", fontWeight: "600" }}>DYNAMIC_COMPILER // outputs.jsx</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ display: "flex", backgroundColor: "rgba(3, 7, 18, 0.6)", padding: "2px", borderRadius: "6px", border: "1px solid rgba(255,255,255,0.05)" }}>
              {["Full", "Half"].map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setCodeMode(mode)}
                  style={{
                    backgroundColor: codeMode === mode ? "rgba(168, 85, 247, 0.15)" : "transparent",
                    color: codeMode === mode ? "#ffffff" : "#6b7280",
                    border: "none",
                    borderRadius: "4px",
                    padding: "3px 12px",
                    fontSize: "10px",
                    fontWeight: "700",
                    cursor: "pointer",
                    fontFamily: "monospace"
                  }}
                >
                  {mode === "Full" ? "FULL CODE" : "HALF CODE"}
                </button>
              ))}
            </div>

            <div style={{ display: "flex", gap: "6px" }}>
              <button onClick={handleCopyCode} style={{ backgroundColor: "transparent", border: "1px solid rgba(255, 255, 255, 0.08)", color: copied ? "#a6e3a1" : "#9ca3af", padding: "4px 10px", borderRadius: "6px", fontSize: "11px", cursor: "pointer", fontFamily: "monospace" }}>
                {copied ? "Copied!" : "Copy Code"}
              </button>
              <button onClick={handleDownloadCodeFile} style={{ backgroundColor: "#ffffff", border: "none", color: "#030712", padding: "4px 10px", borderRadius: "6px", fontSize: "11px", cursor: "pointer", fontFamily: "monospace", fontWeight: "600" }}>
                {downloading ? "Exporting..." : "Download .JSX"}
              </button>
            </div>
          </div>
        </div>

        <div style={{ padding: "16px", overflowX: "auto" }}>
          <pre style={{ margin: 0 }}><code style={{ fontFamily: "monospace", fontSize: "12px", color: "#a6adc8", whiteSpace: "pre-wrap" }}>{currentGeneratedSource}</code></pre>
        </div>
      </div>

    </div>
  );
}
