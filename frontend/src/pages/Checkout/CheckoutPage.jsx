import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAddresses } from "../../services/addressService";
import { getCurrentUser } from "../../services/authService";
import Swal from "sweetalert2";
import { getCheckoutData } from "../../services/checkoutService";
import { placeOrder } from "../../services/orderService";
import {
  createPayment,
  verifyPayment,
  markPaymentFailed,
} from "../../services/paymentService";
import imageMap from "../../utils/imageMapper";
import "./CheckoutPage.css";

function CheckoutPage() {
  const navigate = useNavigate();

  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);

  const [paymentMethod, setPaymentMethod] = useState("ONLINE");
const [isProcessing, setIsProcessing] = useState(false);

const [user, setUser] = useState(null);
const [addresses, setAddresses] = useState([]);
const [selectedAddress, setSelectedAddress] = useState(null);

  // ==========================
  // Load Checkout Data
  // ==========================
  useEffect(() => {
    const loadCheckout = async () => {
      try {
        const [currentUser, checkoutData, addressData] =
          await Promise.all([
            getCurrentUser(),
            getCheckoutData(),
            getAddresses(),
          ]);

        setUser(currentUser);
        setCart(checkoutData);

        const safeAddresses = Array.isArray(addressData)
          ? addressData
          : [];

        setAddresses(safeAddresses);

        if (safeAddresses.length > 0) {
          setSelectedAddress(safeAddresses[0]);
        }
      } catch (error) {
        console.error("Checkout Load Error:", error);

        Swal.fire({
          icon: "error",
          title: "Checkout Failed",
          text:
            error?.response?.data?.message ||
            "Unable to load checkout.",
        });
      } finally {
        setLoading(false);
      }
    };

    loadCheckout();
  }, []);

  // ==========================
  // Payment
  // ==========================
// ==========================
// Payment
// ==========================
const handlePayment = async () => {

  // Prevent multiple clicks
  if (isProcessing) {
    return;
  }

  // Address validation
  if (!selectedAddress) {

    await Swal.fire({
      icon: "warning",
      title: "Select Address",
      text: "Please select a delivery address before placing the order.",
      confirmButtonColor: "#FF6B35",
    });

    return;
  }

  try {

    // =====================================
    // START PROCESSING
    // =====================================

    setIsProcessing(true);


    // =====================================
    // RAZORPAY SDK CHECK
    // =====================================

    if (paymentMethod === "ONLINE" && !window.Razorpay) {

      throw new Error(
        "Razorpay SDK is not loaded. Please refresh the page and try again."
      );
    }


    // =====================================
    // CREATE ORDER
    // =====================================

    const order = await placeOrder();

    if (!order?.orderId) {

      throw new Error(
        "Order ID was not returned by server."
      );
    }


    // =====================================
    // COD
    // =====================================

    if (paymentMethod === "COD") {

      await Swal.fire({
        icon: "success",
        title: "Order Placed!",
        text: "Your order has been placed successfully with Cash On Delivery.",
        confirmButtonColor: "#FF6B35",
      });

      navigate("/order-success");

      return;
    }


    // =====================================
    // ONLINE PAYMENT
    // =====================================

    const payment = await createPayment(
      order.orderId,
      paymentMethod
    );


    if (
      !payment?.razorpayOrderId ||
      !payment?.keyId
    ) {

      throw new Error(
        "Invalid payment information received from server."
      );
    }


    // =====================================
    // RAZORPAY OPTIONS
    // =====================================

    const options = {

      key: payment.keyId,

      amount: Math.round(
        Number(payment.amount) * 100
      ),

      currency: payment.currency || "INR",

      name: "MummyFoods",

      description: "Food Order",

      image: "/logo.png",

      order_id: payment.razorpayOrderId,


      // =================================
      // PREFILL
      // =================================

      prefill: {

        name:
          user?.fullName ||
          selectedAddress?.fullName ||
          "",

        email:
          user?.email ||
          "",

        contact:
          user?.phone ||
          selectedAddress?.mobileNumber ||
          "",
      },


      // =================================
      // THEME
      // =================================

      theme: {
        color: "#FF6B35",
      },


      // =================================
      // PAYMENT SUCCESS
      // =================================

      handler: async function (response) {

        try {

          await verifyPayment(
            response.razorpay_order_id,
            response.razorpay_payment_id,
            response.razorpay_signature
          );


          setIsProcessing(false);


          await Swal.fire({
            icon: "success",
            title: "Payment Successful!",
            text: "Your order has been placed successfully.",
            confirmButtonColor: "#FF6B35",
          });


          navigate("/order-success");

        } catch (error) {

          console.error(
            "Payment Verification Error:",
            error
          );


          setIsProcessing(false);


          await Swal.fire({
            icon: "error",
            title: "Verification Failed",
            text:
              error?.response?.data?.message ||
              "Payment was received but verification failed. Please contact support.",
            confirmButtonColor: "#FF6B35",
          });
        }
      },
    };


    // =====================================
    // CREATE RAZORPAY INSTANCE
    // =====================================

    const razorpay =
      new window.Razorpay(options);


    // =====================================
    // PAYMENT FAILED
    // =====================================

    razorpay.on(
      "payment.failed",
      async function (response) {

        console.error(
          "Razorpay Payment Failed:",
          response
        );


        try {

          await markPaymentFailed(

            response?.error?.metadata?.order_id ||
              payment.razorpayOrderId,

            response?.error?.description ||
              "Razorpay payment failed"
          );

        } catch (error) {

          console.error(
            "Failed to update payment status:",
            error
          );
        }


        setIsProcessing(false);


        await Swal.fire({
          icon: "error",
          title: "Payment Failed",
          text:
            response?.error?.description ||
            "Payment could not be completed. Please try again.",
          confirmButtonColor: "#FF6B35",
        });
      }
    );


    // =====================================
    // PAYMENT MODAL CLOSED
    // =====================================

    razorpay.on(
      "modal.ondismiss",
      function () {

        setIsProcessing(false);

      }
    );


    // =====================================
    // OPEN RAZORPAY
    // =====================================

    razorpay.open();

  } catch (error) {

    console.error(
      "Payment Error:",
      error
    );


    setIsProcessing(false);


    await Swal.fire({
      icon: "error",
      title: "Payment Failed",
      text:
        error?.response?.data?.message ||
        error?.message ||
        "Unable to process payment.",
      confirmButtonColor: "#FF6B35",
    });
  }
}; 
const payButton = document.querySelector(".pay-btn");

if (payButton) {
  payButton.disabled = false;
}

  // ==========================
  // Loading
  // ==========================
  if (loading) {
    return (
      <div className="loading">
        <h2>Loading Checkout...</h2>
        <p>Please wait...</p>
      </div>
    );
  }

  // ==========================
  // Empty Cart
  // ==========================
  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div className="loading">
        <h2>Your Cart is Empty 🛒</h2>

        <p>
          Add some delicious food before checkout.
        </p>

        <button
          className="pay-btn"
          onClick={() => navigate("/restaurants")}
        >
          Browse Restaurants
        </button>
      </div>
    );
  }

  // ==========================
  // Bill Calculation
  // ==========================
  const subtotal = Number(cart.totalAmount) || 0;

  const deliveryFee = 40;

  const gst = Math.round(subtotal * 0.05);

  const grandTotal =
    subtotal +
    deliveryFee +
    gst;

  // ==========================
  // UI
  // ==========================
  return (
    <div className="checkout-page">

      <div className="checkout-container">

        {/* =========================
            LEFT SIDE
        ========================== */}

        <div className="checkout-left">

          {/* =========================
              DELIVERY ADDRESS
          ========================== */}

          <div className="address-card">

            <div className="address-header">

              <h2>
                📍 Delivery Address
              </h2>

              <button
                type="button"
                className="edit-address-btn"
                onClick={() =>
                  navigate("/address")
                }
              >
                Edit
              </button>

            </div>

            {/* Address Selection */}

            {addresses.length > 0 && (
              <div className="address-list">

                {addresses.map((address) => (
                  <label
                    key={address.id}
                    className="address-option"
                  >

                    <input
                      type="radio"
                      name="selectedAddress"
                      checked={
                        selectedAddress?.id ===
                        address.id
                      }
                      onChange={() =>
                        setSelectedAddress(address)
                      }
                    />

                    <span>
                      {address.fullName} (
                      {address.city}
                      )
                    </span>

                  </label>
                ))}

              </div>
            )}

            <hr />

            {/* Selected Address */}

            {selectedAddress ? (
              <div className="selected-address">

                <p>
                  <strong>
                    Name:
                  </strong>{" "}
                  {selectedAddress.fullName}

                  <span className="home-badge">
                    HOME
                  </span>
                </p>

                <p>
                  <strong>
                    📞 Phone:
                  </strong>{" "}
                  {selectedAddress.mobileNumber}
                </p>

                <p>
                  <strong>
                    📍 Address:
                  </strong>

                  <br />

                  {selectedAddress.addressLine}

                  <br />

                  {selectedAddress.city},{" "}
                  {selectedAddress.state} -{" "}
                  {selectedAddress.pincode}
                </p>

              </div>
            ) : (
              <div>
                <p>
                  <strong>
                    No delivery address found.
                  </strong>
                </p>

                <button
                  type="button"
                  className="edit-address-btn"
                  onClick={() =>
                    navigate("/address")
                  }
                >
                  Add Address
                </button>
              </div>
            )}

          </div>

          {/* =========================
              ORDER SUMMARY
          ========================== */}

          <div className="order-card">

            <h2>
              Order Summary
            </h2>

            {cart.items.map((item) => (
              <div
                key={item.cartItemId}
                className="checkout-item"
              >

                <img
                  src={
                    imageMap[item.foodName] ||
                    item.imageUrl
                  }
                  alt={item.foodName}
                />

                <div>

                  <h4>
                    {item.foodName}
                  </h4>

                  <p>
                    ₹{item.price} ×{" "}
                    {item.quantity}
                  </p>

                </div>

                <h4>
                  ₹{item.totalPrice}
                </h4>

              </div>
            ))}

          </div>

        </div>

        {/* =========================
            RIGHT SIDE
        ========================== */}

        <div className="checkout-right">

          {/* =========================
              COUPON
          ========================== */}

          <div className="coupon-card">

            <h3>
              🎁 Apply Coupon
            </h3>

            <div className="coupon-box">

              <input
                type="text"
                placeholder="Enter coupon code"
              />

              <button
                type="button"
                onClick={() => {
                  Swal.fire({
                    icon: "info",
                    title: "Coming Soon",
                    text: "Coupon system will be connected next.",
                    confirmButtonColor:
                      "#FF6B35",
                  });
                }}
              >
                Apply
              </button>

            </div>

            <small>
              Try:{" "}
              <strong>
                WELCOME50
              </strong>
            </small>

          </div>

          {/* =========================
              DELIVERY INFO
          ========================== */}

          <div className="delivery-info">

            <h3>
              🚚 Estimated Delivery
            </h3>

            <p>
              Today • 30-40 mins
            </p>

            <small>
              Track your order after successful
              payment.
            </small>

          </div>

          {/* =========================
              PAYMENT METHOD
          ========================== */}

          <div className="payment-card">

            <h2>
              Select Payment Method
            </h2>

            {/* Online */}

            <label className="payment-option">

              <input
                type="radio"
                name="paymentMethod"
                value="ONLINE"
                checked={
                  paymentMethod ===
                  "ONLINE"
                }
                onChange={(e) =>
                  setPaymentMethod(
                    e.target.value
                  )
                }
              />

              <span>
                💳 UPI / Card / Wallet /
                QR Code
              </span>

            </label>

            {/* UPI Options */}

            {paymentMethod ===
              "ONLINE" && (
              <div className="upi-grid">

                <div className="upi-box">
                  <img
                    src="https://img.icons8.com/color/96/google-pay.png"
                    alt="Google Pay"
                  />
                  <p>
                    Google Pay
                  </p>
                </div>

                <div className="upi-box">
                  <img
                    src="https://img.icons8.com/color/96/phone-pe.png"
                    alt="PhonePe"
                  />
                  <p>
                    PhonePe
                  </p>
                </div>

                <div className="upi-box">
                  <img
                    src="https://img.icons8.com/color/96/paytm.png"
                    alt="Paytm"
                  />
                  <p>
                    Paytm
                  </p>
                </div>

                <div className="upi-box">
                  <img
                    src="https://img.icons8.com/color/96/bhim.png"
                    alt="BHIM"
                  />
                  <p>
                    BHIM UPI
                  </p>
                </div>

                <div className="upi-box">
                  <img
                    src="https://img.icons8.com/fluency/96/qr-code.png"
                    alt="QR"
                  />
                  <p>
                    Scan QR
                  </p>
                </div>

                <div className="upi-box">
                  <img
                    src="https://img.icons8.com/color/96/bank-card-back-side.png"
                    alt="Card"
                  />
                  <p>
                    Cards
                  </p>
                </div>

              </div>
            )}

            {/* COD */}

            <label className="payment-option">

              <input
                type="radio"
                name="paymentMethod"
                value="COD"
                checked={
                  paymentMethod === "COD"
                }
                onChange={(e) =>
                  setPaymentMethod(
                    e.target.value
                  )
                }
              />

              <span>
                💵 Cash On Delivery
              </span>

            </label>

          </div>

          {/* =========================
              BILL DETAILS
          ========================== */}

          <div className="bill-card">

            <h2>
              Bill Details
            </h2>

            <div className="bill-row">
              <span>
                Subtotal
              </span>

              <span>
                ₹{subtotal}
              </span>
            </div>

            <div className="bill-row">
              <span>
                Delivery Fee
              </span>

              <span>
                ₹{deliveryFee}
              </span>
            </div>

            <div className="bill-row">
              <span>
                GST (5%)
              </span>

              <span>
                ₹{gst}
              </span>
            </div>

            <hr />

            <div className="bill-row total">

              <span>
                Grand Total
              </span>

              <span>
                ₹{grandTotal}
              </span>

            </div>

            <div className="bill-features">

              <div>
                🔒 Secure Payment
              </div>

              <div>
                🚚 Fast Delivery
              </div>

              <div>
                ↩ Easy Refund
              </div>

            </div>

            <button
  type="button"
  className="pay-btn"
  onClick={handlePayment}
  disabled={isProcessing}
>
  {isProcessing
    ? "Processing..."
    : paymentMethod === "COD"
      ? "Place Order"
      : `Pay ₹${grandTotal}`}
</button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default CheckoutPage;