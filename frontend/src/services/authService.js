import api from "../api/axios";

// Login
export const loginUser = async (email, password) => {
  const response = await api.post("/auth/login", {
    email,
    password,
  });

  return response.data;
};

// Register
export const registerUser = async (userData) => {
  const response = await api.post("/auth/register", userData);

  return response.data;
};

// Current Logged In User
export const getCurrentUser = async () => {
  const response = await api.get("/auth/me");

  return response.data;
};

// Update Profile
export const updateProfile = async (data) => {
  const response = await api.put("/auth/update-profile", data);

  return response.data;
};

// Change Password
export const changePassword = async (data) => {
  const response = await api.put("/auth/change-password", data);

  return response.data;
};
// Verify Registration OTP
export const verifyRegistrationOtp = async (email, otp) => {
  const response = await api.post("/auth/verify-registration-otp", {
    email,
    otp,
  });

  return response.data;
};

// Forgot Password - Send OTP
export const forgotPassword = async (email) => {
  const response = await api.post("/auth/forgot-password", {
    email,
  });

  return response.data;
};

// Reset Password
export const resetPassword = async (email, otp, newPassword) => {
  const response = await api.post("/auth/reset-password", {
    email,
    otp,
    newPassword,
  });

  return response.data;
};