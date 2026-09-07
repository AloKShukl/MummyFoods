import api from "../api/axios";

// =========================
// PLACE ORDER
// =========================

export const placeOrder = async () => {
  const response = await api.post("/orders/place");
  return response.data;
};


// =========================
// GET MY ORDERS
// =========================

export const getMyOrders = async () => {
  const response = await api.get("/orders/my-orders");
  return response.data;
};


// =========================
// GET ORDER BY ID
// =========================

export const getOrderById = async (orderId) => {
  const response = await api.get(`/orders/${orderId}`);
  return response.data;
};


// =========================
// CANCEL ORDER
// =========================

export const cancelOrder = async (orderId) => {
  const response = await api.delete(`/orders/${orderId}`);
  return response.data;
};


// =========================
// UPDATE ORDER STATUS
// =========================

export const updateOrderStatus = async (orderId, status) => {
  const response = await api.put(
    `/orders/${orderId}/status`,
    null,
    {
      params: {
        status,
      },
    }
  );

  return response.data;
};
// =========================
// ADMIN - GET ALL ORDERS
// =========================

export const getAllOrders = async () => {
  const response = await api.get("/orders/admin/all");

  return response.data;
};


// =========================
// REORDER
// =========================

export const reorderOrder = async (orderId) => {
  const response = await api.post(
    `/orders/${orderId}/reorder`
  );

  return response.data;
};


