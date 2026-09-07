import {
  FaHeart,
  FaShoppingCart,
  FaStar,
} from "react-icons/fa";

import { useEffect, useState } from "react";
import Swal from "sweetalert2";

import { useCart } from "../../context/CartContext";
import { addToCart } from "../../services/cartService";

import {
  addToWishlist,
  removeFromWishlist,
  isInWishlist,
} from "../../services/wishlistService";

function FoodCard({ food, onClick }) {
  const [liked, setLiked] = useState(false);
  const [wishlistLoading, setWishlistLoading] = useState(false);
  const [cartLoading, setCartLoading] = useState(false);
  const [added, setAdded] = useState(false);

  const { setCartCount, loadCart } = useCart();

  // =========================================================
  // FOOD NAME
  // =========================================================

  const foodName = String(
    food?.name ||
    food?.foodName ||
    ""
  ).trim();

  const normalizedFoodName = foodName
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();

  // =========================================================
  // FOOD IMAGE MAP
  // =========================================================
  // IMPORTANT:
  // Each food has its own image.
  // Backend imageUrl will be used only when no mapping exists.
  // =========================================================

  const foodImageMap = {

    // =========================
    // BIRYANI
    // =========================

    "chicken biryani":
      "https://images.unsplash.com/photo-1563379091339-03246963d51a?w=900&q=85",

    "mutton biryani":
      "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=900&q=85",

    "veg biryani":
      "https://images.unsplash.com/photo-1599043513900-ed6fe01dba40?w=900&q=85",


    // =========================
    // PIZZA
    // =========================

    "margherita pizza":
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=900&q=85",

    "farmhouse pizza":
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900&q=85",

    "cheese burst pizza":
      "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=900&q=85",


    // =========================
    // BURGER
    // =========================

    "veg burger":
      "https://images.unsplash.com/photo-1550547660-d9450f859349?w=900&q=85",

    "chicken burger":
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900&q=85",

    "double cheese burger":
      "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=900&q=85",

  };

  // =========================================================
  // IMAGE
  // =========================================================

  const foodImage =
    foodImageMap[normalizedFoodName] ||
    food?.imageUrl ||
    food?.image ||
    "https://via.placeholder.com/400x300?text=Food";

  // =========================================================
  // CHECK WISHLIST STATUS
  // =========================================================

  useEffect(() => {
    let isMounted = true;

    const checkWishlist = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        if (isMounted) {
          setLiked(false);
        }
        return;
      }

      try {
        const result = await isInWishlist(food.id);

        if (isMounted) {
          setLiked(Boolean(result));
        }
      } catch (error) {
        console.error(
          "Wishlist check failed:",
          error
        );

        if (isMounted) {
          setLiked(false);
        }
      }
    };

    checkWishlist();

    return () => {
      isMounted = false;
    };
  }, [food.id]);

  // =========================================================
  // ADD / REMOVE WISHLIST
  // =========================================================

  const handleWishlist = async (e) => {
    e.stopPropagation();

    const token = localStorage.getItem("token");

    if (!token) {
      Swal.fire({
        icon: "warning",
        title: "Login Required",
        text: "Please login first to use wishlist.",
        confirmButtonColor: "#ff5200",
      });

      return;
    }

    if (wishlistLoading) {
      return;
    }

    try {
      setWishlistLoading(true);

      // =========================
      // REMOVE
      // =========================

      if (liked) {
        await removeFromWishlist(food.id);

        setLiked(false);

        window.dispatchEvent(
          new Event("wishlistUpdated")
        );

        Swal.fire({
          icon: "success",
          title: "Removed ❤️",
          text: `${foodName} removed from wishlist.`,
          timer: 1200,
          showConfirmButton: false,
        });

        return;
      }

      // =========================
      // ADD
      // =========================

      await addToWishlist(food.id);

      setLiked(true);

      window.dispatchEvent(
        new Event("wishlistUpdated")
      );

      Swal.fire({
        icon: "success",
        title: "Added to Wishlist ❤️",
        text: `${foodName} saved to your wishlist.`,
        timer: 1200,
        showConfirmButton: false,
      });

    } catch (error) {
      console.error(
        "Wishlist Error:",
        error
      );

      Swal.fire({
        icon: "error",
        title: "Failed",
        text:
          error?.response?.data?.message ||
          "Unable to update wishlist.",
        confirmButtonColor: "#ff5200",
      });

    } finally {
      setWishlistLoading(false);
    }
  };

  // =========================================================
  // ADD TO CART
  // =========================================================

  const handleAddToCart = async (e) => {
    e.stopPropagation();

    const token = localStorage.getItem("token");

    if (!token) {
      Swal.fire({
        icon: "warning",
        title: "Login Required",
        text: "Please login first to add items to cart.",
        confirmButtonColor: "#ff5200",
      });

      return;
    }

    if (cartLoading) {
      return;
    }

    try {
      setCartLoading(true);

      await addToCart(food.id, 1);

      // Immediately update navbar cart badge
      setCartCount((prev) => prev + 1);

      // Sync with backend
      await loadCart();

      setAdded(true);

      Swal.fire({
        icon: "success",
        title: "Added! 🛒",
        text: `${foodName} added to cart.`,
        timer: 1500,
        showConfirmButton: false,
      });

      setTimeout(() => {
        setAdded(false);
      }, 1200);

    } catch (error) {
      console.error(
        "Cart Error:",
        error
      );

      Swal.fire({
        icon: "error",
        title: "Failed",
        text:
          error?.response?.data?.message ||
          "Unable to add item to cart.",
        confirmButtonColor: "#ff5200",
      });

    } finally {
      setCartLoading(false);
    }
  };

  // =========================================================
  // PRICE
  // =========================================================

  const hasDiscount =
    food.discountPrice !== null &&
    food.discountPrice !== undefined &&
    Number(food.discountPrice) > 0 &&
    Number(food.discountPrice) <
      Number(food.price);

  // =========================================================
  // RATING
  // =========================================================

  const rating =
    food.rating !== null &&
    food.rating !== undefined &&
    Number(food.rating) > 0
      ? food.rating
      : 4.8;

  // =========================================================
  // UI
  // =========================================================

  return (
    <div
      className="food-card"
      onClick={onClick}
    >

      {/* =====================================================
          FOOD IMAGE
      ===================================================== */}

      <div className="food-image">

        <img
          src={foodImage}
          alt={foodName}
          loading="lazy"
          onError={(e) => {

            // If mapped image fails,
            // try backend image once.

            if (
              food?.imageUrl &&
              e.currentTarget.src !== food.imageUrl
            ) {
              e.currentTarget.src =
                food.imageUrl;

              return;
            }

            e.currentTarget.src =
              "https://via.placeholder.com/400x300?text=Food";
          }}
        />

        {/* ===================================================
            WISHLIST
        =================================================== */}

        <button
          type="button"
          className={`wishlist-btn ${
            liked ? "liked" : ""
          }`}
          onClick={handleWishlist}
          disabled={wishlistLoading}
          aria-label={
            liked
              ? `Remove ${foodName} from wishlist`
              : `Add ${foodName} to wishlist`
          }
        >
          {wishlistLoading ? (
            <span className="wishlist-spinner">
              ...
            </span>
          ) : (
            <FaHeart />
          )}
        </button>

        {/* ===================================================
            PRICE / OFFER
        =================================================== */}

        <span className="offer-badge">
          {hasDiscount
            ? `₹${food.discountPrice}`
            : "Special"}
        </span>

        {/* ===================================================
            QUICK VIEW
        =================================================== */}

        <div
          className="food-overlay"
          onClick={onClick}
        >
          <button
            type="button"
            className="quick-view-btn"
            onClick={(e) => {
              e.stopPropagation();

              if (onClick) {
                onClick();
              }
            }}
          >
            👁 Quick View
          </button>
        </div>

      </div>

      {/* =====================================================
          FOOD CONTENT
      ===================================================== */}

      <div className="food-content">

        <h3>
          {foodName}
        </h3>

        {/* ===================================================
            RATING
        =================================================== */}

        <div className="food-rating">

          <FaStar color="#FFB400" />

          <span>
            {rating}
          </span>

        </div>

        {/* ===================================================
            PRICE
        =================================================== */}

        <div className="food-price">

          {hasDiscount ? (
            <>
              <span className="discount-price">
                ₹{food.discountPrice}
              </span>

              <span className="original-price">
                ₹{food.price}
              </span>
            </>
          ) : (
            <span className="discount-price">
              ₹{food.price}
            </span>
          )}

        </div>

        {/* ===================================================
            ADD TO CART
        =================================================== */}

        <button
          type="button"
          className={`cart-button ${
            added ? "cart-added" : ""
          }`}
          onClick={handleAddToCart}
          disabled={cartLoading}
        >

          {cartLoading ? (
            <>
              Adding...
            </>
          ) : added ? (
            <>
              ✅ Added
            </>
          ) : (
            <>
              <FaShoppingCart />
              Add To Cart
            </>
          )}

        </button>

      </div>

    </div>
  );
}

export default FoodCard;