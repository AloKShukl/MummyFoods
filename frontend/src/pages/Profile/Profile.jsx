import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import {
  getCurrentUser,
  updateProfile,
  changePassword,
} from "../../services/authService";
import "./Profile.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function Profile() {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Profile Edit
  const [isEditing, setIsEditing] = useState(false);

  // Password Form Hide/Show
  const [showPasswordForm, setShowPasswordForm] = useState(false);

  // Password Show/Hide
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Profile Form
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
  });

  // Password Form
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  useEffect(() => {
    loadProfile();
  }, []);

  // =========================
  // Load Profile
  // =========================

  const loadProfile = async () => {
    try {

      const data = await getCurrentUser();

      setUser(data);

      setFormData({
        fullName: data.fullName,
        phone: data.phone,
      });

    } catch (error) {

      console.log(error);

      Swal.fire({
        icon: "error",
        title: "Failed",
        text: "Unable to load profile.",
      });

    } finally {
      setLoading(false);
    }
  };

  // =========================
  // Edit Profile
  // =========================

  const handleEdit = () => {
    setIsEditing(true);
  };

  // =========================
  // Input Change
  // =========================

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePasswordInput = (e) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value,
    });
  };

  // =========================
  // Update Profile
  // =========================

  const handleUpdate = async () => {

    try {

      const data = await updateProfile(formData);

      setUser(data);

      setFormData({
        fullName: data.fullName,
        phone: data.phone,
      });

      setIsEditing(false);

      Swal.fire({
        icon: "success",
        title: "Success",
        text: "Profile Updated Successfully",
      });

    } catch (error) {

      Swal.fire({
        icon: "error",
        title: "Failed",
        text: error.response?.data?.message || "Update Failed",
      });

    }
  };

  // =========================
  // Change Password
  // =========================

  const handlePasswordChange = async () => {

    // Validation

    if (passwordData.newPassword.length < 6) {

      Swal.fire({
        icon: "warning",
        title: "Password Too Short",
        text: "Password must be at least 6 characters",
      });

      return;
    }

    if (
      passwordData.newPassword !==
      passwordData.confirmPassword
    ) {

      Swal.fire({
        icon: "warning",
        title: "Password Mismatch",
        text: "Confirm Password does not match",
      });

      return;
    }

    try {

      await changePassword(passwordData);

      Swal.fire({
        icon: "success",
        title: "Success",
        text: "Password Changed Successfully",
      });

      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      setShowPasswordForm(false);

    } catch (error) {

      Swal.fire({
        icon: "error",
        title: "Failed",
        text:
          error.response?.data?.message ||
          "Password Change Failed",
      });

    }
  };

  if (loading) {
    return <h2 className="loading">Loading Profile...</h2>;
  }

  return (
    <div className="profile-page">
      <div className="profile-card">
  
        <div className="profile-avatar">
          {user.fullName.charAt(0).toUpperCase()}
        </div>
  
        <h2>{user.fullName}</h2>
  
        <p className="role">{user.role}</p>
  
        <div className="profile-info">
  
          {/* Full Name */}
  
          <div className="info-row">
            <span>👤 Full Name</span>
  
            {isEditing ? (
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
              />
            ) : (
              <strong>{user.fullName}</strong>
            )}
          </div>
  
          {/* Email */}
  
          <div className="info-row">
            <span>📧 Email</span>
            <strong>{user.email}</strong>
          </div>
  
          {/* Phone */}
  
          <div className="info-row">
            <span>📱 Phone</span>
  
            {isEditing ? (
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            ) : (
              <strong>{user.phone}</strong>
            )}
          </div>
  
          {/* User ID */}
  
          <div className="info-row">
            <span>🆔 User ID</span>
            <strong>{user.id}</strong>
          </div>
  
        </div>
  
        <hr />
  
        {/* Edit Profile Buttons */}
  
        <div className="profile-buttons">
  
          {!isEditing ? (
  
            <button
              className="edit-btn"
              onClick={handleEdit}
            >
              Edit Profile
            </button>
  
          ) : (
  
            <>
              <button
                className="edit-btn"
                onClick={handleUpdate}
              >
                Save Changes
              </button>
  
              <button
                className="password-btn"
                onClick={() => {
  
                  setIsEditing(false);
  
                  setFormData({
                    fullName: user.fullName,
                    phone: user.phone,
                  });
  
                }}
              >
                Cancel
              </button>
            </>
  
          )}
  
        </div>
  
        <hr />
  
        {/* Change Password Button */}
  
        <div className="profile-buttons">
  
          {!showPasswordForm ? (
  
            <button
              className="password-btn"
              onClick={() => setShowPasswordForm(true)}
            >
              Change Password
            </button>
  
          ) : (
  
            <>
              <button
                className="password-btn"
                onClick={handlePasswordChange}
              >
                Save Password
              </button>
  
              <button
                className="edit-btn"
                onClick={() => {
  
                  setShowPasswordForm(false);
  
                  setPasswordData({
                    currentPassword: "",
                    newPassword: "",
                    confirmPassword: "",
                  });
  
                }}
              >
                Cancel
              </button>
            </>
  
          )}
  
        </div>
  
        {/* Password Form */}
  
        {showPasswordForm && (
  
          <div className="profile-info">
  
            {/* Current Password */}
  
            <div className="password-field">
  
              <input
                type={
                  showCurrentPassword
                    ? "text"
                    : "password"
                }
                name="currentPassword"
                placeholder="Current Password"
                value={passwordData.currentPassword}
                onChange={handlePasswordInput}
              />
  
              <span
                className="eye-icon"
                onClick={() =>
                  setShowCurrentPassword(
                    !showCurrentPassword
                  )
                }
              >
                {showCurrentPassword ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}
              </span>
  
            </div>
  
            {/* New Password */}
  
            <div className="password-field">
  
              <input
                type={
                  showNewPassword
                    ? "text"
                    : "password"
                }
                name="newPassword"
                placeholder="New Password"
                value={passwordData.newPassword}
                onChange={handlePasswordInput}
              />
  
              <span
                className="eye-icon"
                onClick={() =>
                  setShowNewPassword(
                    !showNewPassword
                  )
                }
              >
                {showNewPassword ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}
              </span>
  
            </div>
  
            {/* Confirm Password */}
  
            <div className="password-field">
  
              <input
                type={
                  showConfirmPassword
                    ? "text"
                    : "password"
                }
                name="confirmPassword"
                placeholder="Confirm Password"
                value={passwordData.confirmPassword}
                onChange={handlePasswordInput}
              />
  
              <span
                className="eye-icon"
                onClick={() =>
                  setShowConfirmPassword(
                    !showConfirmPassword
                  )
                }
              >
                {showConfirmPassword ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}
              </span>
  
            </div>
  
          </div>
  
        )}
  
      </div>
    </div>
  );
  }
  
  export default Profile;