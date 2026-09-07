import { Eye, EyeOff, Lock, Mail, Utensils } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  forgotPassword,
  resetPassword,
} from "../../services/authService";
import "./ForgotPassword.css";

const ForgotPassword = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showOtp, setShowOtp] = useState(false);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  // Send OTP
  const handleSendOtp = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!email.trim()) {
      setError("Please enter your registered email.");
      return;
    }

    try {
      setLoading(true);

      const response = await forgotPassword(email);

      setSuccess(
        response?.message || "OTP has been sent to your email."
      );

      setShowOtp(true);
      setOtp("");
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.response?.data ||
          "Unable to send OTP. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Reset Password
  const handleResetPassword = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!otp || otp.length !== 6) {
      setError("Please enter a valid 6-digit OTP.");
      return;
    }

    if (!newPassword) {
      setError("Please enter your new password.");
      return;
    }

    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      const response = await resetPassword(
        email,
        otp,
        newPassword
      );

      setSuccess(
        response?.message ||
          "Password reset successfully. Redirecting to login..."
      );

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.response?.data ||
          "Invalid OTP or unable to reset password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-password-page">

      {/* ================================
          Left Branded Panel
      ================================= */}

      <div className="forgot-password-left">
        <div className="forgot-password-left-content">

          <div className="forgot-password-logo">
            🍽 MummyFoods
          </div>

          <h1>Forgot Your Password?</h1>

          <p>
            Don't worry! We'll help you get back into your
            MummyFoods account securely.
          </p>

          <div className="forgot-password-blob forgot-password-blob-1" />
          <div className="forgot-password-blob forgot-password-blob-2" />

        </div>
      </div>

      {/* ================================
          Right Form Side
      ================================= */}

      <div className="forgot-password-right">

        <div className="forgot-password-card">

          {/* Mobile Logo */}
          <div className="forgot-mobile-logo">
            <Utensils />
          </div>

          <div>
            <h2>Forgot Password?</h2>

            <p className="forgot-password-subtext">
              {showOtp
                ? "Enter the OTP and your new password"
                : "Enter your registered email to reset your password"}
            </p>
          </div>

          {/* Success Message */}
          {success && (
            <div className="forgot-success">
              {success}
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="forgot-error">
              {error}
            </div>
          )}

          {/* ================================
              Email Form
          ================================= */}

          {!showOtp ? (
            <form onSubmit={handleSendOtp}>

              <div className="forgot-form-group">

                <label>Email Address</label>

                <div className="forgot-input-wrapper">

                  <span className="forgot-input-icon">
                    <Mail />
                  </span>

                  <input
                    type="email"
                    value={email}
                    onChange={(e) =>
                      setEmail(e.target.value)
                    }
                    placeholder="Enter your registered email"
                    disabled={loading}
                  />

                </div>

              </div>

              <button
                type="submit"
                disabled={loading}
                className="forgot-btn"
              >
                {loading ? "Sending OTP..." : "Send OTP"}
              </button>

            </form>
          ) : (

            /* ================================
               OTP + New Password Form
            ================================= */

            <form onSubmit={handleResetPassword}>

              {/* Email */}

              <div className="forgot-form-group">

                <label>Email Address</label>

                <div className="forgot-input-wrapper">

                  <span className="forgot-input-icon">
                    <Mail />
                  </span>

                  <input
                    type="email"
                    value={email}
                    readOnly
                  />

                </div>

              </div>

              {/* OTP */}

              <div className="forgot-form-group">

                <label>Enter OTP</label>

                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={otp}
                  onChange={(e) =>
                    setOtp(
                      e.target.value.replace(/\D/g, "")
                    )
                  }
                  placeholder="Enter 6-digit OTP"
                  className="forgot-otp-input"
                  disabled={loading}
                />

              </div>

              {/* New Password */}

              <div className="forgot-form-group">

                <label>New Password</label>

                <div className="forgot-input-wrapper">

                  <span className="forgot-input-icon">
                    <Lock />
                  </span>

                  <input
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    value={newPassword}
                    onChange={(e) =>
                      setNewPassword(e.target.value)
                    }
                    placeholder="Enter new password"
                    disabled={loading}
                  />

                  <button
                    type="button"
                    className="forgot-password-toggle"
                    onClick={() =>
                      setShowPassword(
                        (prev) => !prev
                      )
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>

                </div>

              </div>

              {/* Reset Password */}

              <button
                type="submit"
                disabled={loading}
                className="forgot-btn"
              >
                {loading
                  ? "Resetting Password..."
                  : "Reset Password"}
              </button>

              {/* Change Email */}

              <button
                type="button"
                className="forgot-change-email"
                onClick={() => {
                  setShowOtp(false);
                  setOtp("");
                  setNewPassword("");
                  setError("");
                  setSuccess("");
                }}
              >
                Change Email
              </button>

            </form>
          )}

          {/* Back to Login */}

          <div className="forgot-footer-text">

            <span>
              Remember your password?{" "}
            </span>

            <Link
              to="/login"
              className="forgot-footer-link"
            >
              Back to Login
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
};

export default ForgotPassword;