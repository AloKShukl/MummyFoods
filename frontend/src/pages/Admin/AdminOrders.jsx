// import { useEffect, useState } from "react";
// import Swal from "sweetalert2";

// import {
//   getAllOrders,
//   updateOrderStatus,
// } from "../../services/orderService";

// import "./AdminOrders.css";

// function AdminOrders() {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [updatingOrderId, setUpdatingOrderId] = useState(null);

//   // =========================
//   // LOAD ALL ORDERS
//   // =========================

//   const fetchOrders = async () => {
//     try {
//       setLoading(true);

//       const data = await getAllOrders();

//       setOrders(Array.isArray(data) ? data : []);
//     } catch (error) {
//       console.error("Admin orders loading error:", error);

//       Swal.fire({
//         icon: "error",
//         title: "Failed",
//         text:
//           error.response?.data?.message ||
//           "Unable to load orders.",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchOrders();
//   }, []);

//   // =========================
//   // UPDATE ORDER STATUS
//   // =========================

//   const handleStatusChange = async (orderId, status) => {
//     try {
//       setUpdatingOrderId(orderId);

//       await updateOrderStatus(orderId, status);

//       await Swal.fire({
//         icon: "success",
//         title: "Status Updated",
//         text: `Order #${orderId} is now ${formatStatus(status)}.`,
//         timer: 1500,
//         showConfirmButton: false,
//       });

//       await fetchOrders();
//     } catch (error) {
//       console.error("Update order status error:", error);

//       Swal.fire({
//         icon: "error",
//         title: "Update Failed",
//         text:
//           error.response?.data?.message ||
//           "Unable to update order status.",
//       });
//     } finally {
//       setUpdatingOrderId(null);
//     }
//   };

//   // =========================
//   // STATUS HELPERS
//   // =========================

//   const formatStatus = (status) => {
//     if (!status) {
//       return "UNKNOWN";
//     }

//     return status
//       .replace(/_/g, " ")
//       .toLowerCase()
//       .replace(/\b\w/g, (letter) => letter.toUpperCase());
//   };

//   const getStatusClass = (status) => {
//     if (!status) {
//       return "unknown";
//     }

//     return status.toLowerCase().replace(/_/g, "-");
//   };

//   // =========================
//   // ALLOWED NEXT STATUS
//   // =========================

//   const getNextStatuses = (currentStatus) => {
//     switch (currentStatus) {
//       case "PENDING_PAYMENT":
//         return ["CONFIRMED", "CANCELLED"];

//       case "CONFIRMED":
//         return ["PREPARING", "CANCELLED"];

//       case "PREPARING":
//         return ["READY_FOR_PICKUP", "CANCELLED"];

//       case "READY_FOR_PICKUP":
//         return ["OUT_FOR_DELIVERY"];

//       case "OUT_FOR_DELIVERY":
//         return ["DELIVERED"];

//       case "DELIVERED":
//       case "CANCELLED":
//         return [];

//       default:
//         return [];
//     }
//   };

//   // =========================
//   // LOADING
//   // =========================

//   if (loading) {
//     return (
//       <div className="admin-orders-page">
//         <div className="admin-orders-container">
//           <div className="admin-orders-header">
//             <div>
//               <h1>Order Management</h1>
//               <p>Manage and update customer orders.</p>
//             </div>
//           </div>

//           <div className="admin-orders-loading">
//             Loading orders...
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // =========================
//   // UI
//   // =========================

//   return (
//     <div className="admin-orders-page">
//       <div className="admin-orders-container">

//         {/* HEADER */}
//         <div className="admin-orders-header">
//           <div>
//             <span className="admin-orders-eyebrow">
//               ADMIN PANEL
//             </span>

//             <h1>Order Management</h1>

//             <p>
//               View all customer orders and manage their status.
//             </p>
//           </div>

//           <button
//             className="admin-refresh-btn"
//             onClick={fetchOrders}
//           >
//             ↻ Refresh
//           </button>
//         </div>

//         {/* SUMMARY */}
//         <div className="admin-order-summary">
//           <div className="summary-card">
//             <span>Total Orders</span>
//             <strong>{orders.length}</strong>
//           </div>

//           <div className="summary-card">
//             <span>Pending Payment</span>
//             <strong>
//               {
//                 orders.filter(
//                   (order) =>
//                     order.status === "PENDING_PAYMENT"
//                 ).length
//               }
//             </strong>
//           </div>

//           <div className="summary-card">
//             <span>Preparing</span>
//             <strong>
//               {
//                 orders.filter(
//                   (order) =>
//                     order.status === "PREPARING"
//                 ).length
//               }
//             </strong>
//           </div>

//           <div className="summary-card">
//             <span>Delivered</span>
//             <strong>
//               {
//                 orders.filter(
//                   (order) =>
//                     order.status === "DELIVERED"
//                 ).length
//               }
//             </strong>
//           </div>
//         </div>

//         {/* EMPTY */}
//         {orders.length === 0 ? (
//           <div className="admin-orders-empty">
//             <div className="empty-icon">📦</div>

//             <h2>No Orders Found</h2>

//             <p>
//               There are currently no customer orders.
//             </p>
//           </div>
//         ) : (
//           <div className="admin-orders-list">

//             {orders.map((order) => {
//               const nextStatuses =
//                 getNextStatuses(order.status);

//               const isUpdating =
//                 updatingOrderId === order.orderId;

//               return (
//                 <div
//                   className="admin-order-card"
//                   key={order.orderId}
//                 >

//                   {/* TOP */}
//                   <div className="admin-order-top">

//                     <div>
//                       <span className="order-number">
//                         ORDER #{order.orderId}
//                       </span>

//                       <h2>
//                         ₹
//                         {Number(
//                           order.totalAmount || 0
//                         ).toFixed(2)}
//                       </h2>

//                       {order.createdAt && (
//                         <p className="order-date">
//                           {new Date(
//                             order.createdAt
//                           ).toLocaleString()}
//                         </p>
//                       )}
//                     </div>

//                     <span
//                       className={`order-status ${getStatusClass(
//                         order.status
//                       )}`}
//                     >
//                       {formatStatus(order.status)}
//                     </span>

//                   </div>

//                   {/* ITEMS */}
//                   <div className="admin-order-items">

//                     <h3>Order Items</h3>

//                     {Array.isArray(order.items) &&
//                     order.items.length > 0 ? (
//                       <div className="items-list">

//                         {order.items.map((item, index) => (
//                           <div
//                             className="admin-order-item"
//                             key={`${order.orderId}-${item.foodItemId}-${index}`}
//                           >
//                             <div className="item-info">
//                               <strong>
//                                 {item.foodName}
//                               </strong>

//                               <span>
//                                 Qty: {item.quantity}
//                               </span>
//                             </div>

//                             <span className="item-price">
//                               ₹
//                               {Number(
//                                 item.totalPrice || 0
//                               ).toFixed(2)}
//                             </span>
//                           </div>
//                         ))}

//                       </div>
//                     ) : (
//                       <p className="no-items">
//                         No item details available.
//                       </p>
//                     )}

//                   </div>

//                   {/* STATUS CONTROL */}
//                   <div className="admin-order-actions">

//                     <div>
//                       <span className="action-label">
//                         Update Status
//                       </span>

//                       {nextStatuses.length === 0 ? (
//                         <p className="final-status-text">
//                           This order can no longer be
//                           updated.
//                         </p>
//                       ) : (
//                         <select
//                           className="status-select"
//                           value=""
//                           disabled={isUpdating}
//                           onChange={(event) => {
//                             const newStatus =
//                               event.target.value;

//                             if (!newStatus) {
//                               return;
//                             }

//                             handleStatusChange(
//                               order.orderId,
//                               newStatus
//                             );
//                           }}
//                         >
//                           <option value="">
//                             Select next status
//                           </option>

//                           {nextStatuses.map((status) => (
//                             <option
//                               key={status}
//                               value={status}
//                             >
//                               {formatStatus(status)}
//                             </option>
//                           ))}
//                         </select>
//                       )}
//                     </div>

//                     {isUpdating && (
//                       <span className="updating-text">
//                         Updating...
//                       </span>
//                     )}

//                   </div>

//                 </div>
//               );
//             })}

//           </div>
//         )}

//       </div>
//     </div>
//   );
// }

// export default AdminOrders;

import { useEffect, useState } from "react";
import Swal from "sweetalert2";

import {
  getAllOrders,
  updateOrderStatus,
} from "../../services/orderService";

import "./AdminOrders.css";

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingOrderId, setUpdatingOrderId] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  // =========================
  // LOAD ALL ORDERS
  // =========================

  const fetchOrders = async () => {
    try {
      setLoading(true);

      const data = await getAllOrders();

      setOrders(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Admin orders loading error:", error);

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
  // UPDATE ORDER STATUS
  // =========================

  const handleStatusChange = async (orderId, status) => {
    try {
      setUpdatingOrderId(orderId);

      await updateOrderStatus(orderId, status);

      await Swal.fire({
        icon: "success",
        title: "Status Updated",
        text: `Order #${orderId} is now ${formatStatus(status)}.`,
        timer: 1500,
        showConfirmButton: false,
      });

      await fetchOrders();
    } catch (error) {
      console.error("Update order status error:", error);

      Swal.fire({
        icon: "error",
        title: "Update Failed",
        text:
          error.response?.data?.message ||
          "Unable to update order status.",
      });
    } finally {
      setUpdatingOrderId(null);
    }
  };

  // =========================
  // STATUS HELPERS
  // =========================

  const formatStatus = (status) => {
    if (!status) {
      return "UNKNOWN";
    }

    return status
      .replace(/_/g, " ")
      .toLowerCase()
      .replace(/\b\w/g, (letter) => letter.toUpperCase());
  };

  const getStatusClass = (status) => {
    if (!status) {
      return "unknown";
    }

    return status.toLowerCase().replace(/_/g, "-");
  };

  // =========================
  // ALLOWED NEXT STATUS
  // =========================

  const getNextStatuses = (currentStatus) => {
    switch (currentStatus) {
      case "PENDING_PAYMENT":
        return ["CONFIRMED", "CANCELLED"];

      case "CONFIRMED":
        return ["PREPARING", "CANCELLED"];

      case "PREPARING":
        return ["READY_FOR_PICKUP", "CANCELLED"];

      case "READY_FOR_PICKUP":
        return ["OUT_FOR_DELIVERY"];

      case "OUT_FOR_DELIVERY":
        return ["DELIVERED"];

      case "DELIVERED":
      case "CANCELLED":
        return [];

      default:
        return [];
    }
  };

  // =========================
  // SEARCH + STATUS FILTER
  // =========================

  const normalizedSearch = searchTerm.trim().toLowerCase();

  const filteredOrders = orders.filter((order) => {
    const orderId = String(order.orderId || "").toLowerCase();

    const foodNames = Array.isArray(order.items)
      ? order.items
          .map((item) => String(item.foodName || "").toLowerCase())
          .join(" ")
      : "";

    const matchesSearch =
      !normalizedSearch ||
      orderId.includes(normalizedSearch) ||
      foodNames.includes(normalizedSearch);

    const matchesStatus =
      statusFilter === "ALL" ||
      order.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // =========================
  // LOADING
  // =========================

  if (loading) {
    return (
      <div className="admin-orders-page">
        <div className="admin-orders-container">
          <div className="admin-orders-header">
            <div>
              <h1>Order Management</h1>
              <p>Manage and update customer orders.</p>
            </div>
          </div>

          <div className="admin-orders-loading">
            Loading orders...
          </div>
        </div>
      </div>
    );
  }

  // =========================
  // UI
  // =========================

  return (
    <div className="admin-orders-page">
      <div className="admin-orders-container">

        {/* HEADER */}
        <div className="admin-orders-header">
          <div>
            <span className="admin-orders-eyebrow">
              ADMIN PANEL
            </span>

            <h1>Order Management</h1>

            <p>
              View all customer orders and manage their status.
            </p>
          </div>

          <div className="admin-orders-header-actions">
            <div className="admin-orders-search">
              <input
                type="text"
                placeholder="Search order or food..."
                value={searchTerm}
                onChange={(event) =>
                  setSearchTerm(event.target.value)
                }
              />

              {searchTerm && (
                <button
                  type="button"
                  className="admin-search-clear"
                  onClick={() => setSearchTerm("")}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>

            <select
              className="admin-orders-filter"
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value)
              }
            >
              <option value="ALL">All Status</option>
              <option value="PENDING_PAYMENT">Pending Payment</option>
              <option value="CONFIRMED">Confirmed</option>
              <option value="PREPARING">Preparing</option>
              <option value="READY_FOR_PICKUP">
                Ready for Pickup
              </option>
              <option value="OUT_FOR_DELIVERY">
                Out for Delivery
              </option>
              <option value="DELIVERED">Delivered</option>
              <option value="CANCELLED">Cancelled</option>
            </select>

            <button
              className="admin-refresh-btn"
              onClick={fetchOrders}
              type="button"
            >
              ↻ Refresh
            </button>
          </div>
        </div>

        {/* SUMMARY */}
        <div className="admin-order-summary">
          <div className="summary-card">
            <span>Total Orders</span>
            <strong>{orders.length}</strong>
          </div>

          <div className="summary-card">
            <span>Pending Payment</span>
            <strong>
              {
                orders.filter(
                  (order) =>
                    order.status === "PENDING_PAYMENT"
                ).length
              }
            </strong>
          </div>

          <div className="summary-card">
            <span>Preparing</span>
            <strong>
              {
                orders.filter(
                  (order) =>
                    order.status === "PREPARING"
                ).length
              }
            </strong>
          </div>

          <div className="summary-card">
            <span>Delivered</span>
            <strong>
              {
                orders.filter(
                  (order) =>
                    order.status === "DELIVERED"
                ).length
              }
            </strong>
          </div>
        </div>

        {/* EMPTY */}
        {orders.length === 0 ? (
          <div className="admin-orders-empty">
            <div className="empty-icon">📦</div>

            <h2>No Orders Found</h2>

            <p>
              There are currently no customer orders.
            </p>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="admin-orders-empty">
            <div className="empty-icon">🔍</div>

            <h2>No Matching Orders</h2>

            <p>
              No orders found for the current search or status filter.
            </p>

            <button
              type="button"
              className="admin-refresh-btn"
              onClick={() => {
                setSearchTerm("");
                setStatusFilter("ALL");
              }}
              style={{ marginTop: "18px" }}
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="admin-orders-list">

            {filteredOrders.map((order) => {
              const nextStatuses =
                getNextStatuses(order.status);

              const isUpdating =
                updatingOrderId === order.orderId;

              return (
                <div
                  className="admin-order-card"
                  key={order.orderId}
                >

                  {/* TOP */}
                  <div className="admin-order-top">

                    <div>
                      <span className="order-number">
                        ORDER #{order.orderId}
                      </span>

                      <h2>
                        ₹
                        {Number(
                          order.totalAmount || 0
                        ).toFixed(2)}
                      </h2>

                      {order.createdAt && (
                        <p className="order-date">
                          {new Date(
                            order.createdAt
                          ).toLocaleString()}
                        </p>
                      )}
                    </div>

                    <span
                      className={`order-status ${getStatusClass(
                        order.status
                      )}`}
                    >
                      {formatStatus(order.status)}
                    </span>

                  </div>

                  {/* ITEMS */}
                  <div className="admin-order-items">

                    <h3>Order Items</h3>

                    {Array.isArray(order.items) &&
                    order.items.length > 0 ? (
                      <div className="items-list">

                        {order.items.map((item, index) => (
                          <div
                            className="admin-order-item"
                            key={`${order.orderId}-${item.foodItemId}-${index}`}
                          >
                            <div className="item-info">
                              <strong>
                                {item.foodName}
                              </strong>

                              <span>
                                Qty: {item.quantity}
                              </span>
                            </div>

                            <span className="item-price">
                              ₹
                              {Number(
                                item.totalPrice || 0
                              ).toFixed(2)}
                            </span>
                          </div>
                        ))}

                      </div>
                    ) : (
                      <p className="no-items">
                        No item details available.
                      </p>
                    )}

                  </div>

                  {/* STATUS CONTROL */}
                  <div className="admin-order-actions">

                    <div>
                      <span className="action-label">
                        Update Status
                      </span>

                      {nextStatuses.length === 0 ? (
                        <p className="final-status-text">
                          This order can no longer be
                          updated.
                        </p>
                      ) : (
                        <select
                          className="status-select"
                          value=""
                          disabled={isUpdating}
                          onChange={(event) => {
                            const newStatus =
                              event.target.value;

                            if (!newStatus) {
                              return;
                            }

                            handleStatusChange(
                              order.orderId,
                              newStatus
                            );
                          }}
                        >
                          <option value="">
                            Select next status
                          </option>

                          {nextStatuses.map((status) => (
                            <option
                              key={status}
                              value={status}
                            >
                              {formatStatus(status)}
                            </option>
                          ))}
                        </select>
                      )}
                    </div>

                    {isUpdating && (
                      <span className="updating-text">
                        Updating...
                      </span>
                    )}

                  </div>

                </div>
              );
            })}

          </div>
        )}

      </div>
    </div>
  );
}

export default AdminOrders;