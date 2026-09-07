import api from "../api/axios";

// Create Razorpay Payment
export const createPayment = async (
  orderId,
  paymentMethod = "ONLINE"
) => {

  const response = await api.post("/payments/create", {
    orderId,
    paymentMethod,
  });

  return response.data;

};

// Verify Payment
export const verifyPayment = async (
  razorpayOrderId,
  razorpayPaymentId,
  razorpaySignature
) => {

  const response = await api.post("/payments/verify", {

    razorpayOrderId,
    razorpayPaymentId,
    razorpaySignature,

  });

  return response.data;

};
// Mark Payment Failed
export const markPaymentFailed = async (
  razorpayOrderId,
  failureReason
) => {

  const response = await api.post(
    `/payments/failed?razorpayOrderId=${encodeURIComponent(
      razorpayOrderId
    )}&failureReason=${encodeURIComponent(
      failureReason || "Razorpay payment failed"
    )}`
  );

  return response.data;
};