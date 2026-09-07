import { useEffect, useState } from "react";
import "./FoodModal.css";
import imageMap from "../../utils/imageMapper";

import {
  FaTimes,
  FaStar,
  FaHeart,
} from "react-icons/fa";

import Swal from "sweetalert2";

import { addToCart } from "../../services/cartService";
import {
  addToWishlist,
  removeFromWishlist,
  isInWishlist,
} from "../../services/wishlistService";

import { useCart } from "../../context/CartContext";

function FoodModal({ food, onClose }) {

  const { loadCart } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [liked, setLiked] = useState(false);
  const [wishlistLoading, setWishlistLoading] = useState(false);

  // =========================
  // RESET MODAL DATA
  // =========================

  useEffect(() => {

    setQuantity(1);
    setLiked(false);

  }, [food]);


  // =========================
  // CHECK WISHLIST STATUS
  // =========================

  useEffect(() => {

    const checkWishlist = async () => {

      const token = localStorage.getItem("token");

      if (!token || !food?.id) {
        setLiked(false);
        return;
      }

      try {

        const result = await isInWishlist(food.id);

        setLiked(result);

      } catch (error) {

        console.error(
          "Wishlist check failed:",
          error
        );

        setLiked(false);

      }

    };

    checkWishlist();

  }, [food?.id]);


  // =========================
  // INCREASE QUANTITY
  // =========================

  const increase = () => {

    setQuantity((prev) => prev + 1);

  };


  // =========================
  // DECREASE QUANTITY
  // =========================

  const decrease = () => {

    setQuantity((prev) =>
      prev > 1 ? prev - 1 : 1
    );

  };


  // =========================
  // ADD TO CART
  // =========================

  const handleAddToCart = async () => {

    const token = localStorage.getItem("token");

    if (!token) {

      Swal.fire({
        icon: "warning",
        title: "Login Required",
        text: "Please login first.",
      });

      return;
    }

    try {

      await addToCart(
        food.id,
        quantity
      );

      await loadCart();

      Swal.fire({
        icon: "success",
        title: "Added!",
        text: `${food.name} added to cart.`,
        timer: 1500,
        showConfirmButton: false,
      });

      onClose();

    } catch (error) {

      console.error(
        "Add to cart error:",
        error
      );

      Swal.fire({
        icon: "error",
        title: "Failed",
        text: "Unable to add item.",
      });

    }

  };


  // =========================
  // ADD / REMOVE WISHLIST
  // =========================

  const handleWishlist = async () => {

    const token = localStorage.getItem("token");

    if (!token) {

      Swal.fire({
        icon: "warning",
        title: "Login Required",
        text: "Please login first to use wishlist.",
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

        await removeFromWishlist(
          food.id
        );

        setLiked(false);

        window.dispatchEvent(
          new Event("wishlistUpdated")
        );

        Swal.fire({
          icon: "success",
          title: "Removed ❤️",
          text: `${food.name} removed from wishlist.`,
          timer: 1200,
          showConfirmButton: false,
        });

        return;
      }


      // =========================
      // ADD
      // =========================

      await addToWishlist(
        food.id
      );

      setLiked(true);

      window.dispatchEvent(
        new Event("wishlistUpdated")
      );

      Swal.fire({
        icon: "success",
        title: "Added to Wishlist ❤️",
        text: `${food.name} saved to your wishlist.`,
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
        text: "Unable to update wishlist.",
      });

    } finally {

      setWishlistLoading(false);

    }

  };


  // =========================
  // IMAGE
  // =========================

  const foodImage =
    imageMap[food.name] ||
    food.imageUrl ||
    "https://via.placeholder.com/500x400?text=Food";


  // =========================
  // PRICE
  // =========================

  const currentPrice =
    food.discountPrice ||
    food.price;


  // =========================
  // RATING
  // =========================

  const rating =
    food.rating > 0
      ? food.rating
      : 4.9;


  return (

    <div
      className="modal-overlay"
      onClick={onClose}
    >

      <div
        className="food-modal"
        onClick={(e) =>
          e.stopPropagation()
        }
      >

        {/* =========================
            CLOSE BUTTON
        ========================= */}

        <button
          type="button"
          className="close-btn"
          onClick={onClose}
        >
          <FaTimes />
        </button>


        {/* =========================
            LEFT IMAGE
        ========================= */}

        <div className="modal-left">

          <img
            src={foodImage}
            alt={food.name}
          />

        </div>


        {/* =========================
            RIGHT CONTENT
        ========================= */}

        <div className="modal-right">

          {/* FOOD NAME */}

          <h2>
            {food.name}
          </h2>


          {/* RATING */}

          <div className="food-modal-rating">

            <FaStar />

            <span>
              {rating}
            </span>

            <small>
              • 250+ Reviews
            </small>

          </div>


          {/* DELIVERY */}

          <div className="delivery-time">
            🚀 25–30 mins Delivery
          </div>


          {/* OFFER */}

          <div className="offer-chip">
            🔥 20% OFF Today
          </div>


          {/* PRICE */}

          <div className="modal-price">

            <span className="modal-discount">
              ₹{currentPrice}
            </span>

            {food.discountPrice && (

              <span className="modal-original">
                ₹{food.price}
              </span>

            )}

          </div>


          {/* DESCRIPTION */}

          <p>

            Freshly prepared using premium
            ingredients. Perfectly cooked with
            rich flavours and delivered hot to
            your doorstep.

          </p>


          {/* =========================
              QUANTITY
          ========================= */}

          <div className="quantity">

            <button
              type="button"
              onClick={decrease}
            >
              -
            </button>

            <span>
              {quantity}
            </span>

            <button
              type="button"
              onClick={increase}
            >
              +
            </button>

          </div>


          {/* =========================
              ACTION BUTTONS
          ========================= */}

          <div className="modal-buttons">

            {/* CART */}

            <button
              type="button"
              className="modal-cart-btn"
              onClick={handleAddToCart}
            >
              <span>
                🛒
              </span>

              Add To Cart
            </button>


            {/* WISHLIST */}

            <button
              type="button"
              className={`modal-wish-btn ${
                liked ? "liked" : ""
              }`}
              onClick={handleWishlist}
              disabled={wishlistLoading}
              title={
                liked
                  ? "Remove from Wishlist"
                  : "Add to Wishlist"
              }
            >

              <FaHeart />

            </button>

          </div>

        </div>

      </div>

    </div>

  );

}

export default FoodModal;