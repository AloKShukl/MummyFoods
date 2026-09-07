import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import {
  getCart,
  removeCartItem,
  updateCartItem,
} from "../../services/cartService";

import { useCart } from "../../context/CartContext";

import imageMap from "../../utils/imageMapper";
import "./CartPage.css";

function CartPage() {
  const navigate = useNavigate();

  // Global cart count / Navbar sync
  const { loadCart } = useCart();

  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);

  // ==========================
  // Fetch Cart
  // ==========================
  const fetchCart = async () => {
    try {
      setLoading(true);

      const data = await getCart();

      console.log("Cart:", data);

      setCart(data);
    } catch (error) {
      console.error("Failed to fetch cart:", error);

      setCart(null);

      Swal.fire({
        icon: "error",
        title: "Failed",
        text: "Unable to load your cart.",
      });
    } finally {
      setLoading(false);
    }
  };

  // ==========================
  // Load Cart Once
  // ==========================
  useEffect(() => {
    fetchCart();
  }, []);

  // ==========================
  // Update Quantity
  // ==========================
  const changeQuantity = async (cartItemId, quantity) => {
    if (quantity < 1) return;

    try {
      const data = await updateCartItem(
        cartItemId,
        quantity
      );

      // Update Cart Page
      setCart(data);

      // Update Navbar cart count
      await loadCart();

    } catch (error) {
      console.error(
        "Failed to update quantity:",
        error
      );

      Swal.fire({
        icon: "error",
        title: "Failed",
        text: "Unable to update quantity.",
      });
    }
  };

  // ==========================
  // Remove Item
  // ==========================
  const handleRemove = async (cartItemId) => {
    const result = await Swal.fire({
      title: "Remove Item?",
      text: "Do you want to remove this item from cart?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#FF6B35",
      cancelButtonColor: "#999",
      confirmButtonText: "Yes, Remove",
    });

    if (!result.isConfirmed) return;

    try {
      // Remove item from backend
      await removeCartItem(cartItemId);

      // ==========================
      // IMPORTANT
      // Sync Navbar cart count
      // ==========================
      await loadCart();

      // Refresh Cart Page
      await fetchCart();

      await Swal.fire({
        icon: "success",
        title: "Removed!",
        timer: 1200,
        showConfirmButton: false,
      });

    } catch (error) {
      console.error(
        "Failed to remove item:",
        error
      );

      Swal.fire({
        icon: "error",
        title: "Failed",
        text: "Unable to remove item.",
      });
    }
  };

  // ==========================
  // Loading
  // ==========================
  if (loading) {
    return (
      <div className="cart-page">
        <div className="cart-container">
          <h2 style={{ textAlign: "center" }}>
            Loading Cart...
          </h2>
        </div>
      </div>
    );
  }

  // ==========================
  // Safe Cart Items
  // ==========================
  const cartItems = Array.isArray(cart?.items)
    ? cart.items
    : [];

  // ==========================
  // Empty Cart
  // ==========================
  if (!cart || cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-container">

          <h1 className="cart-title">
            🛒 My Cart
          </h1>

          <div
            style={{
              textAlign: "center",
              padding: "40px 20px",
            }}
          >

            <h2>
              Your cart is empty 🛒
            </h2>

            <button
              className="checkout-btn"
              onClick={() =>
                navigate("/restaurant")
              }
              style={{
                marginTop: "20px",
              }}
            >
              Browse Restaurants →
            </button>

          </div>

        </div>
      </div>
    );
  }

  // ==========================
  // Amount Calculations
  // ==========================
  const subtotal =
    Number(cart.totalAmount) || 0;

  const deliveryFee = 40;

  const gst = subtotal * 0.05;

  const discount = 20;

  const grandTotal =
    subtotal +
    deliveryFee +
    gst -
    discount;

  // ==========================
  // UI
  // ==========================
  return (
    <div className="cart-page">

      <div className="cart-container">

        <h1 className="cart-title">
          🛒 My Cart
        </h1>

        <div className="cart-layout">

          {/* ==========================
              LEFT - CART ITEMS
          ========================== */}

          <div className="cart-items">

            {cartItems.map((item) => (

              <div
                key={item.cartItemId}
                className="cart-card"
              >

                <img
                  src={
                    imageMap[item.foodName] ||
                    item.imageUrl ||
                    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800"
                  }
                  alt={item.foodName}
                  className="cart-image"
                />

                <div className="cart-info">

                  <h3>
                    {item.foodName}
                  </h3>

                  <p className="price">
                    ₹{Number(item.price) || 0} each
                  </p>

                  {/* Quantity */}

                  <div className="quantity-box">

                    <button
                      type="button"
                      onClick={() =>
                        changeQuantity(
                          item.cartItemId,
                          item.quantity - 1
                        )
                      }
                      disabled={
                        item.quantity <= 1
                      }
                    >
                      −
                    </button>

                    <span>
                      {item.quantity}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        changeQuantity(
                          item.cartItemId,
                          item.quantity + 1
                        )
                      }
                    >
                      +
                    </button>

                  </div>

                  {/* Bottom Row */}

                  <div className="bottom-row">

                    <h4>
                      ₹
                      {Number(
                        item.totalPrice
                      ) || 0}
                    </h4>

                    <button
                      type="button"
                      className="remove-btn"
                      onClick={() =>
                        handleRemove(
                          item.cartItemId
                        )
                      }
                    >
                      Remove
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

          {/* ==========================
              RIGHT - ORDER SUMMARY
          ========================== */}

          <div className="cart-summary">

            <h2>
              Order Summary
            </h2>

            <div className="summary-row">
              <span>
                Subtotal
              </span>

              <span>
                ₹{subtotal.toFixed(2)}
              </span>
            </div>

            <div className="summary-row">
              <span>
                Delivery Fee
              </span>

              <span>
                ₹{deliveryFee.toFixed(2)}
              </span>
            </div>

            <div className="summary-row">
              <span>
                GST (5%)
              </span>

              <span>
                ₹{gst.toFixed(2)}
              </span>
            </div>

            <div className="summary-row discount">

              <span>
                Discount
              </span>

              <span>
                -₹{discount.toFixed(2)}
              </span>

            </div>

            <hr />

            <div className="summary-total">

              <span>
                Grand Total
              </span>

              <span>
                ₹{grandTotal.toFixed(2)}
              </span>

            </div>

            <div className="summary-features">

              <p>
                ✔ Secure Payment
              </p>

              <p>
                ✔ Fast Delivery
              </p>

              <p>
                ✔ Easy Refund
              </p>

            </div>

            <button
              type="button"
              className="checkout-btn"
              onClick={() =>
                navigate("/checkout")
              }
            >
              Proceed To Checkout →
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default CartPage;