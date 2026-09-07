import { useEffect, useState } from "react";
import Swal from "sweetalert2";

import {
  getMyOrders,
  cancelOrder,
  reorderOrder,
} from "../../services/orderService";

import "./Orders.css";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // =========================
  // LOAD ORDERS
  // =========================

  const fetchOrders = async () => {
    try {
      setLoading(true);

      const data = await getMyOrders();

      setOrders(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Orders loading error:", error);

      Swal.fire({
        icon: "error",
        title: "Failed",
        text:
          error.response?.data?.message ||
          "Unable to load orders.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // =========================
  // CANCEL ORDER
  // =========================

  const handleCancelOrder = async (orderId) => {
    const result = await Swal.fire({
      title: "Cancel Order?",
      text: "Do you really want to cancel this order?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, Cancel",
      cancelButtonText: "No",
      confirmButtonColor: "#e0224e",
    });

    if (!result.isConfirmed) {
      return;
    }

    try {
      await cancelOrder(orderId);

      await Swal.fire({
        icon: "success",
        title: "Order Cancelled",
        text: "Your order has been cancelled successfully.",
        timer: 1500,
        showConfirmButton: false,
      });

      await fetchOrders();
    } catch (error) {
      console.error("Cancel order error:", error);

      Swal.fire({
        icon: "error",
        title: "Cancellation Failed",
        text:
          error.response?.data?.message ||
          "Unable to cancel order.",
      });
    }
  };

  // =========================
  // REORDER
  // =========================

  const handleReorder = async (orderId) => {
    try {
      await reorderOrder(orderId);

      await Swal.fire({
        icon: "success",
        title: "Added to Cart 🛒",
        text:
          "All available items from this order have been added to your cart.",
        confirmButtonColor: "#ff6b35",
      });

      window.location.href = "/cart";
    } catch (error) {
      console.error("Reorder error:", error);

      Swal.fire({
        icon: "error",
        title: "Reorder Failed",
        text:
          error.response?.data?.message ||
          "Unable to reorder this order.",
      });
    }
  };

  // =========================
  // STATUS HELPERS
  // =========================

  const getStatusLabel = (status) => {
    if (!status) {
      return "UNKNOWN";
    }

    return status.replace(/_/g, " ");
  };

  const getTrackingSteps = () => [
    {
      key: "CONFIRMED",
      label: "✓ Confirmed",
    },
    {
      key: "PREPARING",
      label: "🍳 Preparing",
    },
    {
      key: "READY_FOR_PICKUP",
      label: "📦 Ready",
    },
    {
      key: "OUT_FOR_DELIVERY",
      label: "🛵 Out For Delivery",
    },
    {
      key: "DELIVERED",
      label: "✅ Delivered",
    },
  ];

  const getCurrentStep = (status) => {
    const steps = [
      "CONFIRMED",
      "PREPARING",
      "READY_FOR_PICKUP",
      "OUT_FOR_DELIVERY",
      "DELIVERED",
    ];

    return steps.indexOf(status);
  };

  // =========================
  // LOADING
  // =========================

  if (loading) {
    return (
      <div className="orders-page">
        <div className="orders-loading">
          <div className="orders-loading-spinner"></div>

          <h2>Loading Orders...</h2>

          <p>Please wait while we fetch your orders.</p>
        </div>
      </div>
    );
  }

  // =========================
  // EMPTY ORDERS
  // =========================

  if (orders.length === 0) {
    return (
      <div className="orders-page">
        <div className="orders-header">
          <span className="orders-label">
            ORDER HISTORY
          </span>

          <h1>My Orders</h1>

          <p>
            Track all your previous and current food
            orders.
          </p>
        </div>

        <div className="empty-orders">
          <div className="empty-orders-icon">
            🍔
          </div>

          <h2>No Orders Found</h2>

          <p>
            You haven't placed any orders yet.
          </p>

          <button
            type="button"
            className="browse-food-btn"
            onClick={() => {
              window.location.href = "/";
            }}
          >
            Browse Food
          </button>
        </div>
      </div>
    );
  }

  // =========================
  // MAIN
  // =========================

  return (
    <div className="orders-page">

      {/* =========================
          HEADER
      ========================= */}

      <div className="orders-header">

        <span className="orders-label">
          ORDER HISTORY
        </span>

        <h1>My Orders</h1>

        <p>
          Track all your previous and current food
          orders.
        </p>

      </div>

      {/* =========================
          ORDERS
      ========================= */}

      <div className="orders-list">

        {orders.map((order) => {

          const status =
            order.status || "UNKNOWN";

          const currentStep =
            getCurrentStep(status);

          const isCancelled =
            status === "CANCELLED";

          const isDelivered =
            status === "DELIVERED";

          const canCancel =
            !isCancelled &&
            !isDelivered;

          return (
            <div
              className={`order-card ${
                isCancelled
                  ? "order-card-cancelled"
                  : ""
              }`}
              key={order.orderId}
            >

              {/* =========================
                  TOP STRIP
              ========================= */}

              <div className="order-status-strip"></div>

              {/* =========================
                  ORDER HEADER
              ========================= */}

              <div className="order-top">

                <div className="order-heading">

                  <span className="order-small-label">
                    ORDER
                  </span>

                  <h3>
                    #{order.orderId}
                  </h3>

                  <p>
                    {order.createdAt
                      ? new Date(
                          order.createdAt
                        ).toLocaleString()
                      : "Date unavailable"}
                  </p>

                </div>

                <span
                  className={`status-badge ${status.toLowerCase()}`}
                >
                  {getStatusLabel(status)}
                </span>

              </div>

              {/* =========================
                  ITEMS
              ========================= */}

              <div className="order-items">

                <div className="order-items-heading">
                  <span>ORDER ITEMS</span>
                </div>

                {Array.isArray(order.items) &&
                order.items.length > 0 ? (
                  order.items.map((item, index) => (
                    <div
                      className="order-item-row"
                      key={
                        item.foodItemId ??
                        `${order.orderId}-${index}`
                      }
                    >

                      <div className="order-item-left">

                        <span className="food-item-icon">
                          🍽
                        </span>

                        <div>

                          <strong>
                            {item.foodName ||
                              "Food Item"}
                          </strong>

                          <span>
                            Quantity:{" "}
                            {item.quantity || 0}
                          </span>

                        </div>

                      </div>

                      <div className="order-item-price">

                        ₹
                        {item.totalPrice ??
                          (
                            Number(item.price || 0) *
                            Number(item.quantity || 0)
                          ).toFixed(2)}

                      </div>

                    </div>
                  ))
                ) : (
                  <p className="no-order-items">
                    No item details available.
                  </p>
                )}

              </div>

              {/* =========================
                  TOTAL + ACTIONS
              ========================= */}

              <div className="order-bottom">

                <div className="order-total">

                  <strong>
                    TOTAL AMOUNT
                  </strong>

                  <h3>
                    ₹
                    {order.totalAmount ?? 0}
                  </h3>

                </div>

                <div className="order-actions">

                  {canCancel && (
                    <button
                      type="button"
                      className="cancel-btn"
                      onClick={() =>
                        handleCancelOrder(
                          order.orderId
                        )
                      }
                    >
                      ✕ Cancel Order
                    </button>
                  )}

                  <button
                    type="button"
                    className="reorder-btn"
                    onClick={() =>
                      handleReorder(
                        order.orderId
                      )
                    }
                  >
                    🔄 Reorder
                  </button>

                </div>

              </div>

              {/* =========================
                  CANCELLED MESSAGE
              ========================= */}

              {isCancelled && (
                <div className="cancelled-message">
                  <span>✕</span>

                  <div>
                    <strong>
                      Order Cancelled
                    </strong>

                    <p>
                      This order has been cancelled
                      and cannot be updated.
                    </p>
                  </div>
                </div>
              )}

              {/* =========================
                  TRACKING
              ========================= */}

              {!isCancelled && (
                <div className="tracking-wrapper">

                  <div className="tracking-title">
                    <span>
                      ORDER TRACKING
                    </span>

                    {isDelivered && (
                      <strong>
                        Delivered 🎉
                      </strong>
                    )}
                  </div>

                  <div className="tracking">

                    {getTrackingSteps().map(
                      (step, index) => {

                        const isActive =
                          currentStep >= index;

                        return (
                          <div
                            key={step.key}
                            className={`track-step ${
                              isActive
                                ? "active"
                                : ""
                            }`}
                          >

                            <div className="track-dot">
                              {isActive &&
                                index <
                                  currentStep + 1
                                ? "✓"
                                : ""}
                            </div>

                            <span>
                              {step.label}
                            </span>

                          </div>
                        );
                      }
                    )}

                  </div>

                </div>
              )}

            </div>
          );
        })}

      </div>
    </div>
  );
}

export default Orders;