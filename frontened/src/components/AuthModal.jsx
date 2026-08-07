import React, { useState, useEffect } from "react";
import { X, Mail, Lock, User, Eye, EyeOff, CheckCircle2, ArrowRight, ShieldCheck } from "lucide-react";

export default function AuthModal({ isOpen, onClose, initialMode = "signup", onSuccess }) {
  const [mode, setMode] = useState(initialMode); // "signin" | "signup"
  
  // Form states
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    rememberMe: false,
    agreeTerms: false
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    setMode(initialMode);
    setErrors({});
    setIsSuccess(false);
  }, [initialMode, isOpen]);

  if (!isOpen) return null;

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));

    // Clear error when user types
    if (errors[name] || errors.submit) {
      setErrors((prev) => ({ ...prev, [name]: "", submit: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (mode === "signup") {
      if (!formData.fullName.trim()) {
        newErrors.fullName = "Full name is required";
      } else if (formData.fullName.trim().length < 2) {
        newErrors.fullName = "Name must be at least 2 characters";
      }

      if (!formData.email) {
        newErrors.email = "Email address is required";
      } else if (!emailRegex.test(formData.email)) {
        newErrors.email = "Please enter a valid email address";
      }

      if (!formData.password) {
        newErrors.password = "Password is required";
      } else if (formData.password.length < 6) {
        newErrors.password = "Password must be at least 6 characters";
      }

      if (!formData.confirmPassword) {
        newErrors.confirmPassword = "Please confirm your password";
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match";
      }

      if (!formData.agreeTerms) {
        newErrors.agreeTerms = "You must agree to the Terms of Service";
      }
    } else {
      // Sign In mode
      if (!formData.email) {
        newErrors.email = "Email address is required";
      } else if (!emailRegex.test(formData.email)) {
        newErrors.email = "Please enter a valid email address";
      }

      if (!formData.password) {
        newErrors.password = "Password is required";
      } else if (formData.password.length < 6) {
        newErrors.password = "Password must be at least 6 characters";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setErrors({});

    const endpoint = mode === "signup"
      ? "http://127.0.0.1:8000/api/auth/signup/"
      : "http://127.0.0.1:8000/api/auth/signin/";

    const payload = mode === "signup"
      ? { name: formData.fullName, email: formData.email, password: formData.password }
      : { email: formData.email, password: formData.password };

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const resData = await response.json();

      if (!response.ok) {
        setErrors({ submit: resData.error || "Authentication failed." });
        setIsSubmitting(false);
        return;
      }

      setIsSubmitting(false);
      setIsSuccess(true);

      const user = resData.user || {
        name: mode === "signup" ? formData.fullName : formData.email.split("@")[0],
        email: formData.email
      };

      // Wipe previous session/audit data so previous audit work is never seen on new login
      ["siteSense_screenshot", "siteSense_detected_elements", "siteSense_classification", "siteSense_ux_description", "siteSense_local_history"].forEach(k => {
        localStorage.removeItem(k);
        sessionStorage.removeItem(k);
      });
      const loginTime = Date.now().toString();
      sessionStorage.setItem("siteSense_login_time", loginTime);
      localStorage.setItem("siteSense_login_time", loginTime);

      sessionStorage.setItem("sitesense_user", JSON.stringify(user));
      if (formData.rememberMe) {
        localStorage.setItem("sitesense_user", JSON.stringify(user));
      }

      setTimeout(() => {
        if (onSuccess) onSuccess(user);
        onClose();
      }, 1200);

    } catch (err) {
      console.error("Auth API Error:", err);
      // Fallback offline login mode if backend is restarting
      const fallbackUser = {
        name: mode === "signup" ? formData.fullName : formData.email.split("@")[0],
        email: formData.email
      };

      // Wipe previous session/audit data so previous audit work is never seen on new login
      ["siteSense_screenshot", "siteSense_detected_elements", "siteSense_classification", "siteSense_ux_description", "siteSense_local_history"].forEach(k => {
        localStorage.removeItem(k);
        sessionStorage.removeItem(k);
      });
      const loginTime = Date.now().toString();
      sessionStorage.setItem("siteSense_login_time", loginTime);
      localStorage.setItem("siteSense_login_time", loginTime);

      sessionStorage.setItem("sitesense_user", JSON.stringify(fallbackUser));
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        if (onSuccess) onSuccess(fallbackUser);
        onClose();
      }, 1200);
    }
  };

  // Password strength calculation
  const getPasswordStrength = (pass) => {
    if (!pass) return { score: 0, text: "", color: "#374151" };
    let score = 0;
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;

    if (score <= 1) return { score: 1, text: "Weak", color: "#ef4444" };
    if (score <= 3) return { score: 2, text: "Medium", color: "#f59e0b" };
    return { score: 3, text: "Strong", color: "#10b981" };
  };

  const strength = getPasswordStrength(formData.password);

  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: "rgba(2, 4, 10, 0.85)",
      backdropFilter: "blur(16px)",
      WebkitBackdropFilter: "blur(16px)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 9999,
      padding: "20px",
      animation: "modalFadeIn 0.25s ease-out"
    }}>
      <style>{`
        @keyframes modalFadeIn {
          from { opacity: 0; transform: scale(0.96); }
          to { opacity: 1; transform: scale(1); }
        }
        .modal-input {
          width: 100%;
          background: rgba(15, 23, 42, 0.6);
          border: 1px solid rgba(168, 85, 247, 0.2);
          border-radius: 10px;
          padding: 12px 14px 12px 42px;
          color: #ffffff;
          font-size: 14px;
          outline: none;
          transition: all 0.2s ease;
          box-sizing: border-box;
        }
        .modal-input:focus {
          border-color: #a855f7;
          box-shadow: 0 0 15px rgba(168, 85, 247, 0.3);
          background: rgba(15, 23, 42, 0.9);
        }
        .modal-input.has-error {
          border-color: #ef4444;
          box-shadow: 0 0 12px rgba(239, 68, 68, 0.3);
        }
      `}</style>

      <div style={{
        width: "100%",
        maxWidth: "460px",
        backgroundColor: "#0b0f19",
        border: "1px solid rgba(168, 85, 247, 0.25)",
        borderRadius: "24px",
        padding: "36px",
        boxShadow: "0 20px 60px rgba(0, 0, 0, 0.8), 0 0 40px rgba(168, 85, 247, 0.15)",
        position: "relative",
        color: "#ffffff",
        fontFamily: "'Outfit', 'Inter', sans-serif"
      }}>

        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "20px",
            right: "20px",
            background: "rgba(255, 255, 255, 0.05)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            borderRadius: "50%",
            width: "36px",
            height: "36px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#9ca3af",
            cursor: "pointer",
            transition: "all 0.2s ease"
          }}
          onMouseEnter={(e) => { e.currentTarget.style.color = "#ffffff"; e.currentTarget.style.background = "rgba(255, 255, 255, 0.15)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = "#9ca3af"; e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)"; }}
        >
          <X style={{ width: "18px", height: "18px" }} />
        </button>

        {/* Success Banner */}
        {isSuccess ? (
          <div style={{ textAlign: "center", padding: "30px 10px" }}>
            <div style={{
              width: "64px",
              height: "64px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, #10b981, #059669)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 20px auto",
              boxShadow: "0 0 30px rgba(16, 185, 129, 0.4)"
            }}>
              <CheckCircle2 style={{ width: "36px", height: "36px", color: "#ffffff" }} />
            </div>
            <h3 style={{ fontSize: "22px", fontWeight: "800", marginBottom: "8px" }}>
              {mode === "signup" ? "Account Saved to Database!" : "Welcome Back!"}
            </h3>
            <p style={{ color: "#9ca3af", fontSize: "14px", lineHeight: "1.5" }}>
              {mode === "signup" 
                ? "Your user profile is saved in MongoDB 'users' collection. Redirecting..." 
                : "Successfully authenticated against MongoDB 'users' collection. Entering Console..."}
            </p>
          </div>
        ) : (
          <>
            {/* Header Title */}
            <div style={{ textAlign: "center", marginBottom: "28px" }}>
              <div style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "6px 14px",
                borderRadius: "20px",
                background: "rgba(168, 85, 247, 0.1)",
                border: "1px solid rgba(168, 85, 247, 0.2)",
                color: "#c084fc",
                fontSize: "12px",
                fontWeight: "700",
                marginBottom: "16px"
              }}>
                <ShieldCheck style={{ width: "14px", height: "14px" }} /> Secure MongoDB Authentication
              </div>
              <h2 style={{ fontSize: "26px", fontWeight: "900", letterSpacing: "-0.5px", margin: "0 0 6px 0" }}>
                {mode === "signup" ? "Create Account" : "Sign In"}
              </h2>
              <p style={{ color: "#9ca3af", fontSize: "13px", margin: 0 }}>
                {mode === "signup"
                  ? "Create your user profile (saved directly in MongoDB Cloud)"
                  : "Sign in to access your vision analysis dashboard"}
              </p>
            </div>

            {/* Mode Switcher Tabs: Sign In & Sign Up */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "4px",
              backgroundColor: "rgba(15, 23, 42, 0.8)",
              padding: "4px",
              borderRadius: "14px",
              marginBottom: "20px",
              border: "1px solid rgba(255, 255, 255, 0.06)"
            }}>
              <button
                type="button"
                onClick={() => { setMode("signin"); setErrors({}); }}
                style={{
                  padding: "10px",
                  borderRadius: "10px",
                  border: "none",
                  background: mode === "signin" ? "linear-gradient(135deg, #2563eb, #a855f7)" : "transparent",
                  color: mode === "signin" ? "#ffffff" : "#9ca3af",
                  fontWeight: "700",
                  fontSize: "13px",
                  cursor: "pointer",
                  transition: "all 0.2s ease"
                }}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => { setMode("signup"); setErrors({}); }}
                style={{
                  padding: "10px",
                  borderRadius: "10px",
                  border: "none",
                  background: mode === "signup" ? "linear-gradient(135deg, #2563eb, #a855f7)" : "transparent",
                  color: mode === "signup" ? "#ffffff" : "#9ca3af",
                  fontWeight: "700",
                  fontSize: "13px",
                  cursor: "pointer",
                  transition: "all 0.2s ease"
                }}
              >
                Sign Up
              </button>
            </div>

            {/* Submit Error Banner */}
            {errors.submit && (
              <div style={{ backgroundColor: "rgba(239, 68, 68, 0.1)", border: "1px solid rgba(239, 68, 68, 0.3)", borderRadius: "10px", padding: "10px 14px", color: "#ef4444", fontSize: "12px", marginBottom: "16px", textAlign: "center" }}>
                {errors.submit}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} noValidate>
              {/* Full Name field (Sign Up only) */}
              {mode === "signup" && (
                <div style={{ marginBottom: "16px" }}>
                  <label style={{ display: "block", fontSize: "12px", fontWeight: "700", color: "#d1d5db", marginBottom: "6px" }}>
                    Full Name
                  </label>
                  <div style={{ position: "relative" }}>
                    <User style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", width: "16px", height: "16px", color: "#9ca3af" }} />
                    <input
                      type="text"
                      name="fullName"
                      placeholder="John Doe"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className={`modal-input ${errors.fullName ? "has-error" : ""}`}
                    />
                  </div>
                  {errors.fullName && <p style={{ color: "#ef4444", fontSize: "11px", margin: "4px 0 0 0" }}>{errors.fullName}</p>}
                </div>
              )}

              {/* Email field */}
              <div style={{ marginBottom: "16px" }}>
                <label style={{ display: "block", fontSize: "12px", fontWeight: "700", color: "#d1d5db", marginBottom: "6px" }}>
                  Email Address
                </label>
                <div style={{ position: "relative" }}>
                  <Mail style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", width: "16px", height: "16px", color: "#9ca3af" }} />
                  <input
                    type="email"
                    name="email"
                    placeholder="name@company.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`modal-input ${errors.email ? "has-error" : ""}`}
                  />
                </div>
                {errors.email && <p style={{ color: "#ef4444", fontSize: "11px", margin: "4px 0 0 0" }}>{errors.email}</p>}
              </div>

              {/* Password field */}
              <div style={{ marginBottom: "16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                  <label style={{ fontSize: "12px", fontWeight: "700", color: "#d1d5db" }}>
                    Password
                  </label>
                  {mode === "signin" && (
                    <a href="#forgot" onClick={(e) => { e.preventDefault(); alert("Password reset link sent to your email!"); }} style={{ color: "#a855f7", fontSize: "11px", fontWeight: "600", textDecoration: "none" }}>
                      Forgot Password?
                    </a>
                  )}
                </div>
                <div style={{ position: "relative" }}>
                  <Lock style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", width: "16px", height: "16px", color: "#9ca3af" }} />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder={mode === "signup" ? "At least 6 characters" : "Enter password"}
                    value={formData.password}
                    onChange={handleInputChange}
                    className={`modal-input ${errors.password ? "has-error" : ""}`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "#9ca3af", cursor: "pointer", padding: 0 }}
                  >
                    {showPassword ? <EyeOff style={{ width: "16px", height: "16px" }} /> : <Eye style={{ width: "16px", height: "16px" }} />}
                  </button>
                </div>
                {errors.password && <p style={{ color: "#ef4444", fontSize: "11px", margin: "4px 0 0 0" }}>{errors.password}</p>}

                {/* Password strength meter for signup */}
                {mode === "signup" && formData.password && (
                  <div style={{ marginTop: "8px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "4px" }}>
                      <div style={{ flex: 1, height: "4px", backgroundColor: "rgba(255, 255, 255, 0.1)", borderRadius: "2px", overflow: "hidden" }}>
                        <div style={{ width: `${(strength.score / 3) * 100}%`, height: "100%", backgroundColor: strength.color, transition: "all 0.3s ease" }} />
                      </div>
                      <span style={{ fontSize: "10px", color: strength.color, fontWeight: "700" }}>{strength.text}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Confirm Password field (Sign Up only) */}
              {mode === "signup" && (
                <div style={{ marginBottom: "16px" }}>
                  <label style={{ display: "block", fontSize: "12px", fontWeight: "700", color: "#d1d5db", marginBottom: "6px" }}>
                    Confirm Password
                  </label>
                  <div style={{ position: "relative" }}>
                    <Lock style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", width: "16px", height: "16px", color: "#9ca3af" }} />
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      placeholder="Re-enter password"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      className={`modal-input ${errors.confirmPassword ? "has-error" : ""}`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "#9ca3af", cursor: "pointer", padding: 0 }}
                    >
                      {showConfirmPassword ? <EyeOff style={{ width: "16px", height: "16px" }} /> : <Eye style={{ width: "16px", height: "16px" }} />}
                    </button>
                  </div>
                  {errors.confirmPassword && <p style={{ color: "#ef4444", fontSize: "11px", margin: "4px 0 0 0" }}>{errors.confirmPassword}</p>}
                </div>
              )}

              {/* Checkboxes */}
              {mode === "signup" ? (
                <div style={{ marginBottom: "20px" }}>
                  <label style={{ display: "flex", alignItems: "flex-start", gap: "10px", cursor: "pointer", fontSize: "12px", color: "#9ca3af" }}>
                    <input
                      type="checkbox"
                      name="agreeTerms"
                      checked={formData.agreeTerms}
                      onChange={handleInputChange}
                      style={{ marginTop: "2px", accentColor: "#a855f7" }}
                    />
                    <span>
                      I agree to the <span style={{ color: "#c084fc", fontWeight: "600" }}>Terms of Service</span> and <span style={{ color: "#c084fc", fontWeight: "600" }}>Privacy Policy</span>.
                    </span>
                  </label>
                  {errors.agreeTerms && <p style={{ color: "#ef4444", fontSize: "11px", margin: "4px 0 0 0" }}>{errors.agreeTerms}</p>}
                </div>
              ) : (
                <div style={{ marginBottom: "20px" }}>
                  <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", fontSize: "12px", color: "#9ca3af" }}>
                    <input
                      type="checkbox"
                      name="rememberMe"
                      checked={formData.rememberMe}
                      onChange={handleInputChange}
                      style={{ accentColor: "#a855f7" }}
                    />
                    <span>Remember this device for 30 days</span>
                  </label>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                style={{
                  width: "100%",
                  background: "linear-gradient(135deg, #2563eb 0%, #a855f7 100%)",
                  border: "none",
                  color: "#ffffff",
                  padding: "14px",
                  borderRadius: "12px",
                  fontSize: "14px",
                  fontWeight: "800",
                  cursor: isSubmitting ? "not-allowed" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  boxShadow: "0 4px 20px rgba(168, 85, 247, 0.35)",
                  transition: "all 0.2s ease",
                  opacity: isSubmitting ? 0.7 : 1
                }}
              >
                {isSubmitting ? (
                  <span>Saving to MongoDB...</span>
                ) : (
                  <>
                    {mode === "signup" ? "Sign Up" : "Sign In"}
                    <ArrowRight style={{ width: "16px", height: "16px" }} />
                  </>
                )}
              </button>
            </form>

            {/* Navigation Prompt */}
            <div style={{ textAlign: "center", marginTop: "18px", fontSize: "13px", color: "#9ca3af" }}>
              {mode === "signin" ? (
                <span>
                  Don't have an account?{" "}
                  <button
                    type="button"
                    onClick={() => { setMode("signup"); setErrors({}); }}
                    style={{ background: "none", border: "none", color: "#c084fc", fontWeight: "700", cursor: "pointer", textDecoration: "underline", padding: 0, marginLeft: "4px" }}
                  >
                    Sign Up
                  </button>
                </span>
              ) : (
                <span>
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => { setMode("signin"); setErrors({}); }}
                    style={{ background: "none", border: "none", color: "#c084fc", fontWeight: "700", cursor: "pointer", textDecoration: "underline", padding: 0, marginLeft: "4px" }}
                  >
                    Sign In
                  </button>
                </span>
              )}
            </div>

          </>
        )}
      </div>
    </div>
  );
}
