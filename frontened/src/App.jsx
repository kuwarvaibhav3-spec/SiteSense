import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import HistoryVault from "./pages/HistoryVault";
import Yolov8Detection from "./pages/Yolov8Detection";
import ModelPipeline from "./pages/ModelPipeline";
import UxAudit from "./pages/UxAudit";
import CodeGen from "./pages/CodeGen";
import UxComparison from "./pages/UxComparison";
import HomeLanding from "./pages/HomeLanding";
import ZipDetection from "./pages/ZipDetection";


export default function App() {
  return (
    <Router>
      <Routes>
        {/*  Route 1: Home Dashboard Ingestion Hub */}
        <Route path="/" element={<HomeLanding />} />
        <Route path="/dashboard" element={<Dashboard />} />

        {/*  Route 2: Interactive YOLOv8 Canvas Frame */}
        <Route path="/yolov8-detection" element={<Yolov8Detection />} />
        
        {/*  Route 3: Multi-Model Pipeline Stream Inspector */}
        <Route path="/pipeline" element={<ModelPipeline />} />

        {/*  Route 4: UI/UX Quality & WCAG Audit Scorecard */}
        <Route path="/audit" element={<UxAudit />} />
        
        {/*  Route 5: React Sandbox Code Synthesizer Canvas */}
        <Route path="/codegen" element={<CodeGen />} />

        {/*  Route 6: UI/UX Side-by-Side Benchmark Comparison Matrix */}
        <Route path="/comparison" element={<UxComparison />} />

        {/*  Route 7: History Ingestion Vault Logs */}
        <Route path="/history" element={<HistoryVault />} />

        {/*  Route 8: ZIP Codebase Auto-Fix & Refactor Inspector */}
        <Route path="/zip-detection" element={<ZipDetection />} />
      </Routes>
    </Router>
  );
}
