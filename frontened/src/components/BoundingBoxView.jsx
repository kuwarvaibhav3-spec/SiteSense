import React, { useState } from "react";
import { Maximize2, X } from "lucide-react";

const classColorMap = {
  "Navbar Grid": { border: "#2563eb", bg: "rgba(37, 99, 235, 0.04)" },
  "KPI Cards Grid": { border: "#f97316", bg: "rgba(249, 115, 22, 0.04)" },
  "Line Chart": { border: "#10b981", bg: "rgba(16, 185, 129, 0.03)" },
  "Ledger Table": { border: "#a855f7", bg: "rgba(168, 85, 247, 0.03)" },
  "CTA Button": { border: "#ec4899", bg: "rgba(236, 72, 153, 0.04)" }
};

const defaultTheme = { border: "#cba6f7", bg: "rgba(203, 166, 247, 0.08)" };

export default function BoundingBoxView({ screenshot, boxes, allowExpand = true, imageFilter = "none" }) {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const getImgSrc = () => {
    if (!screenshot) return "";
    if (screenshot.startsWith("data:") || screenshot.startsWith("blob:") || screenshot.startsWith("/") || screenshot.startsWith("http")) {
      return screenshot;
    }
    return `http://127.0.0.1:8000/media/screenshots/${screenshot}`;
  };

  const imgSrc = getImgSrc();

  return (
    <>
      <div style={{ position: "relative", width: "100%", height: "100%", display: "flex", justifyContent: "center", alignItems: "center" }}>
        {/* Wrapper is inline-block to shrink wrap the photo dimensions exactly */}
        <div style={{ position: "relative", display: "inline-block", maxWidth: "100%" }}>
          
          {/* Expand Image Button */}
          {allowExpand && imgSrc && (
            <button
              type="button"
              onClick={() => setIsLightboxOpen(true)}
              title="Expand & View Full Scanned Image"
              style={{
                position: "absolute",
                top: "12px",
                right: "12px",
                zIndex: 25,
                backgroundColor: "rgba(10, 6, 20, 0.8)",
                border: "1px solid rgba(168, 85, 247, 0.4)",
                color: "#c084fc",
                padding: "6px 12px",
                borderRadius: "8px",
                fontSize: "11px",
                fontWeight: "700",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                backdropFilter: "blur(8px)",
                boxShadow: "0 4px 16px rgba(0,0,0,0.5)",
                transition: "all 0.2s ease",
                fontFamily: "'Outfit', 'Inter', sans-serif"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(168, 85, 247, 0.9)";
                e.currentTarget.style.color = "#ffffff";
                e.currentTarget.style.transform = "scale(1.05)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(10, 6, 20, 0.8)";
                e.currentTarget.style.color = "#c084fc";
                e.currentTarget.style.transform = "scale(1)";
              }}
            >
              <Maximize2 style={{ width: "13px", height: "13px" }} />
              <span>Expand Image</span>
            </button>
          )}

          <img 
            src={imgSrc} 
            alt="AI Ingestion Stream" 
            onClick={() => allowExpand && setIsLightboxOpen(true)}
            style={{ 
              display: "block", 
              maxWidth: "100%", 
              height: "auto", 
              maxHeight: "520px", 
              borderRadius: "16px",
              border: "1px solid rgba(255,255,255,0.1)",
              cursor: allowExpand ? "zoom-in" : "default",
              filter: imageFilter
            }} 
            onError={(e) => {
              if (screenshot && !screenshot.startsWith("data:") && !screenshot.startsWith("http://localhost")) {
                e.currentTarget.src = `http://localhost:8000/media/screenshots/${screenshot}`;
              }
            }}
          />
          
          {/* Overlay bounding boxes relative to the wrapper containing only the photo */}
          {boxes && boxes.map((box, index) => {
            const coords = box.box || [box.xmin, box.ymin, box.xmax, box.ymax];
            const [xmin, ymin, xmax, ymax] = coords;

            const left = xmin * 100;
            const top = ymin * 100;
            const width = (xmax - xmin) * 100;
            const height = (ymax - ymin) * 100;

            const theme = classColorMap[box.label] || defaultTheme;

            return (
              <div
                key={index}
                style={{
                  position: "absolute",
                  border: `1.5px solid ${theme.border}`,
                  backgroundColor: theme.bg,
                  left: `${left}%`,
                  top: `${top}%`,
                  width: `${width}%`,
                  height: `${height}%`,
                  boxSizing: "border-box",
                  pointerEvents: "none",
                  borderRadius: "4px",
                  boxShadow: `0 0 10px ${theme.border}35`,
                  zIndex: 10
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    top: "-15px",
                    left: 0,
                    backgroundColor: theme.border,
                    color: "#ffffff",
                    fontSize: "8px",
                    fontFamily: "monospace",
                    fontWeight: "700",
                    padding: "1px 4px",
                    borderRadius: "2px",
                    whiteSpace: "nowrap"
                  }}
                >
                  {box.label} {box.confidence ? `(${Math.round(box.confidence * 100)}%)` : ""}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 🔍 LIGHTBOX FULL-SCREEN SCANNED IMAGE VIEWER MODAL */}
      {isLightboxOpen && (
        <div style={{
          position: "fixed",
          inset: 0,
          zIndex: 99999,
          backgroundColor: "rgba(2, 4, 10, 0.94)",
          backdropFilter: "blur(16px)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "32px",
          boxSizing: "border-box"
        }} onClick={() => setIsLightboxOpen(false)}>
          
          {/* Close Button */}
          <button
            onClick={() => setIsLightboxOpen(false)}
            style={{
              position: "absolute",
              top: "24px",
              right: "24px",
              backgroundColor: "rgba(255, 255, 255, 0.1)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              borderRadius: "50%",
              width: "44px",
              height: "44px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#ffffff",
              cursor: "pointer",
              boxShadow: "0 0 20px rgba(0,0,0,0.8)",
              transition: "all 0.2s ease"
            }}
          >
            <X style={{ width: "22px", height: "22px" }} />
          </button>

          {/* Full Scanned Image Container with Bounding Box Overlays */}
          <div style={{ position: "relative", display: "inline-block", maxWidth: "92vw", maxHeight: "88vh" }} onClick={(e) => e.stopPropagation()}>
            <img
              src={imgSrc}
              alt="Full Scanned Image View"
              style={{
                display: "block",
                maxWidth: "100%",
                maxHeight: "85vh",
                borderRadius: "16px",
                boxShadow: "0 25px 60px rgba(0,0,0,0.9), 0 0 40px rgba(168,85,247,0.2)",
                border: "1px solid rgba(168,85,247,0.3)",
                filter: imageFilter
              }}
            />

            {/* Overlay bounding boxes relative to the expanded scanned photo */}
            {boxes && boxes.map((box, index) => {
              const coords = box.box || [box.xmin, box.ymin, box.xmax, box.ymax];
              const [xmin, ymin, xmax, ymax] = coords;

              const left = xmin * 100;
              const top = ymin * 100;
              const width = (xmax - xmin) * 100;
              const height = (ymax - ymin) * 100;

              const theme = classColorMap[box.label] || defaultTheme;

              return (
                <div
                  key={index}
                  style={{
                    position: "absolute",
                    border: `2px solid ${theme.border}`,
                    backgroundColor: theme.bg,
                    left: `${left}%`,
                    top: `${top}%`,
                    width: `${width}%`,
                    height: `${height}%`,
                    boxSizing: "border-box",
                    pointerEvents: "none",
                    borderRadius: "6px",
                    boxShadow: `0 0 16px ${theme.border}50`,
                    zIndex: 10
                  }}
                >
                  <span
                    style={{
                      position: "absolute",
                      top: "-18px",
                      left: 0,
                      backgroundColor: theme.border,
                      color: "#ffffff",
                      fontSize: "10px",
                      fontFamily: "monospace",
                      fontWeight: "800",
                      padding: "2px 6px",
                      borderRadius: "4px",
                      whiteSpace: "nowrap",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.6)"
                    }}
                  >
                    {box.label} {box.confidence ? `(${Math.round(box.confidence * 100)}%)` : ""}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}
