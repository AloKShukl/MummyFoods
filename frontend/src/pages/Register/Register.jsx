import { Eye, EyeOff, Lock, Mail, Phone, User, Utensils } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser, verifyRegistrationOtp } from "../../services/authService";

function Register() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
  });

  const navigate = useNavigate();

  const [showOtp, setShowOtp] = useState(false);
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const response = await registerUser(formData);

      setSuccess(
        response.message ||
          "OTP sent to your email. Please verify your email."
      );

      setShowOtp(true);
      setOtp("");
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
  
    if (!otp || otp.length !== 6) {
      setError("Please enter a valid 6-digit OTP.");
      return;
    }
  
    setLoading(true);
    setSuccess("");
    setError("");
  
    try {
      const response = await verifyRegistrationOtp(formData.email, otp);
  
      setSuccess(
        response.message ||
          "Email verified successfully! Your account has been created."
      );
  
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Invalid OTP. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };
  return (
    <div style={styles.container}>
      {/* Left Brand Hero Section */}
      <div style={styles.leftPanel}>
        <div style={styles.circleBg1}></div>
        <div style={styles.circleBg2}></div>

        <div style={styles.heroContent}>
          <div style={styles.brandBadgeContainer}>
            <div style={styles.brandIconWrapper}>
              <Utensils size={22} color="#FF5200" />
            </div>
            <span style={styles.brandText}>
              Mummy<span style={{ opacity: 0.85 }}>Foods</span>
            </span>
          </div>

          <h1 style={styles.heroTitle}>Join Us Today!</h1>
          <p style={styles.heroSubtitle}>
            Create an account to track your orders, reorder favorites, and get
            exclusive homemade meal deals.
          </p>
        </div>
      </div>

      {/* Right Form Section */}
      <div style={styles.rightPanel}>
        <div style={styles.formBox}>
          <h2 style={styles.formTitle}>Create Account</h2>
          <p style={styles.formSubtitle}>
            Enter your details to register a new account
          </p>

          {!showOtp ? (
  <form onSubmit={handleRegister} style={styles.form}>
    {/* Full Name Input */}
    <div style={styles.inputGroup}>
      <label style={styles.label}>Full Name</label>
      <div style={styles.inputWrapper}>
        <User size={18} style={styles.icon} />
        <input
          type="text"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          placeholder="Enter Full Name"
          style={styles.input}
          required
        />
      </div>
    </div>

    {/* Email Input */}
    <div style={styles.inputGroup}>
      <label style={styles.label}>Email Address</label>
      <div style={styles.inputWrapper}>
        <Mail size={18} style={styles.icon} />
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter Email"
          style={styles.input}
          required
        />
      </div>
    </div>

    {/* Phone Input */}
    <div style={styles.inputGroup}>
      <label style={styles.label}>Phone Number</label>
      <div style={styles.inputWrapper}>
        <Phone size={18} style={styles.icon} />
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Enter Phone Number"
          style={styles.input}
          required
        />
      </div>
    </div>

    {/* Password Input */}
    <div style={styles.inputGroup}>
      <label style={styles.label}>Password</label>
      <div style={styles.inputWrapper}>
        <Lock size={18} style={styles.icon} />
        <input
          type={showPassword ? "text" : "password"}
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter Password"
          style={styles.inputPassword}
          required
        />

        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          style={styles.toggleBtn}
        >
          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </div>

    {error && <div style={styles.errorAlert}>{error}</div>}
    {success && <div style={styles.successAlert}>{success}</div>}

    <button
      type="submit"
      disabled={loading}
      style={{
        ...styles.submitBtn,
        opacity: loading ? 0.8 : 1,
        cursor: loading ? "not-allowed" : "pointer",
      }}
    >
      {loading ? "Sending OTP..." : "Register"}
    </button>
  </form>
) : (
  <form onSubmit={handleVerifyOtp} style={styles.form}>
    {/* OTP Verification */}
    <div style={styles.inputGroup}>
      <label style={styles.label}>Email Verification OTP</label>

      <p
        style={{
          fontSize: "13px",
          color: "#6B7280",
          margin: "0 0 4px 0",
          lineHeight: "1.5",
        }}
      >
        We have sent a 6-digit OTP to{" "}
        <strong style={{ color: "#374151" }}>
          {formData.email}
        </strong>
      </p>

      <input
        type="text"
        inputMode="numeric"
        maxLength="6"
        value={otp}
        onChange={(e) =>
          setOtp(e.target.value.replace(/\D/g, ""))
        }
        placeholder="Enter 6-digit OTP"
        style={{
          ...styles.input,
          paddingLeft: "14px",
          textAlign: "center",
          fontSize: "20px",
          fontWeight: "700",
          letterSpacing: "6px",
        }}
        required
      />
    </div>

    {error && <div style={styles.errorAlert}>{error}</div>}
    {success && <div style={styles.successAlert}>{success}</div>}

    <button
      type="submit"
      disabled={loading}
      style={{
        ...styles.submitBtn,
        opacity: loading ? 0.8 : 1,
        cursor: loading ? "not-allowed" : "pointer",
      }}
    >
      {loading ? "Verifying..." : "Verify OTP"}
    </button>

    <button
      type="button"
      onClick={() => {
        setShowOtp(false);
        setOtp("");
        setError("");
        setSuccess("");
      }}
      style={{
        background: "transparent",
        border: "none",
        color: "#FF5200",
        fontSize: "14px",
        fontWeight: "700",
        cursor: "pointer",
        padding: "4px",
      }}
    >
      ← Back to Registration
    </button>
  </form>
)}

          {/* Footer Navigation */}
          <p style={styles.footerText}>
            Already have an account?{" "}
            <Link to="/login" style={styles.link}>
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    minHeight: "calc(100vh - 75px)",
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    backgroundColor: "#FFFFFF",
  },

  leftPanel: {
    flex: 1,
    background: "linear-gradient(135deg, #FF6B00 0%, #FF3D00 100%)",
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    padding: "40px",
    color: "#FFFFFF",
  },

  circleBg1: {
    position: "absolute",
    width: "480px",
    height: "480px",
    borderRadius: "50%",
    backgroundColor: "rgba(255, 255, 255, 0.12)",
    top: "-80px",
    right: "-100px",
  },

  circleBg2: {
    position: "absolute",
    width: "350px",
    height: "350px",
    borderRadius: "50%",
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    bottom: "-50px",
    left: "-80px",
  },

  heroContent: {
    position: "relative",
    zIndex: 2,
    maxWidth: "420px",
  },

  brandBadgeContainer: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "32px",
  },

  brandIconWrapper: {
    width: "44px",
    height: "44px",
    borderRadius: "14px",
    backgroundColor: "#FFFFFF",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 8px 20px rgba(0, 0, 0, 0.15)",
  },

  brandText: {
    fontSize: "26px",
    fontWeight: "800",
    letterSpacing: "-0.5px",
    color: "#FFFFFF",
  },

  heroTitle: {
    fontSize: "42px",
    fontWeight: "800",
    lineHeight: "1.15",
    marginBottom: "16px",
  },

  heroSubtitle: {
    fontSize: "15.5px",
    lineHeight: "1.6",
    opacity: "0.92",
    fontWeight: "400",
  },

  rightPanel: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px 20px",
    backgroundColor: "#FFFFFF",
  },

  formBox: {
    width: "100%",
    maxWidth: "420px",
  },

  formTitle: {
    fontSize: "30px",
    fontWeight: "800",
    color: "#111827",
    marginBottom: "6px",
  },

  formSubtitle: {
    fontSize: "14px",
    color: "#6B7280",
    marginBottom: "28px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },

  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },

  label: {
    fontSize: "13px",
    fontWeight: "700",
    color: "#374151",
  },

  inputWrapper: {
    position: "relative",
    display: "flex",
    alignItems: "center",
  },

  icon: {
    position: "absolute",
    left: "14px",
    color: "#9CA3AF",
  },

  input: {
    width: "100%",
    padding: "12px 14px 12px 42px",
    borderRadius: "10px",
    border: "1px solid #E5E7EB",
    backgroundColor: "#F9FAFB",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
    color: "#1F2937",
  },

  inputPassword: {
    width: "100%",
    padding: "12px 45px 12px 42px",
    borderRadius: "10px",
    border: "1px solid #E5E7EB",
    backgroundColor: "#F9FAFB",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
    color: "#1F2937",
  },

  toggleBtn: {
    position: "absolute",
    right: "14px",
    background: "none",
    border: "none",
    color: "#6B7280",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
  },

  submitBtn: {
    marginTop: "8px",
    padding: "14px",
    borderRadius: "10px",
    border: "none",
    backgroundColor: "#FF5200",
    color: "#FFFFFF",
    fontSize: "15.5px",
    fontWeight: "700",
    boxShadow: "0 4px 14px rgba(255, 82, 0, 0.35)",
    transition: "all 0.2s ease",
  },

  errorAlert: {
    backgroundColor: "#FEE2E2",
    color: "#DC2626",
    padding: "10px 14px",
    borderRadius: "8px",
    fontSize: "13px",
    fontWeight: "600",
  },

  successAlert: {
    backgroundColor: "#D1FAE5",
    color: "#059669",
    padding: "10px 14px",
    borderRadius: "8px",
    fontSize: "13px",
    fontWeight: "600",
  },

  footerText: {
    marginTop: "24px",
    textAlign: "center",
    fontSize: "14px",
    color: "#6B7280",
  },

  link: {
    color: "#FF5200",
    fontWeight: "700",
    textDecoration: "none",
  },
};

export default Register;