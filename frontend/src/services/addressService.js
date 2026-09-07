import api from "../api/axios";

// ===============================
// Get All Addresses
// ===============================
export const getAddresses = async () => {
  const response = await api.get("/address");
  return response.data;
};

// ===============================
// Add Address
// ===============================
export const addAddress = async (data) => {
  const response = await api.post("/address", data);
  return response.data;
};

// ===============================
// Get Address By Id
// ===============================
export const getAddressById = async (id) => {
  const response = await api.get(`/address/${id}`);
  return response.data;
};

// ===============================
// Update Address
// ===============================
export const updateAddress = async (id, data) => {
  const response = await api.put(`/address/${id}`, data);
  return response.data;
};

// ===============================
// Delete Address
// ===============================
export const deleteAddress = async (id) => {
  const response = await api.delete(`/address/${id}`);
  return response.data;
};

// ================= Get Address By Id =================

