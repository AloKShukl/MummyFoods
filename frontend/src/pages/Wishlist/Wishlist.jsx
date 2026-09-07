import { useEffect, useState } from "react";
import {
    FaHeart,
    FaShoppingCart,
    FaStar,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

import {
    getWishlist,
    removeFromWishlist,
} from "../../services/wishlistService";

import { useCart } from "../../context/CartContext";
import { addToCart } from "../../services/cartService";

import imageMap from "../../utils/imageMapper";

import "./Wishlist.css";

function Wishlist() {

  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const { loadCart } = useCart();

  // =========================
  // LOAD WISHLIST
  // =========================

  useEffect(() => {

    const loadWishlist = async () => {
  
      const token = localStorage.getItem("token");
  
      if (!token) {
        setWishlistItems([]);
        setLoading(false);
        return;
      }
  
      try {
  
        const data = await getWishlist();
  
        console.log("Wishlist API Response:", data);
  
        setWishlistItems(
          Array.isArray(data) ? data : []
        );
  
      } catch (error) {
  
        console.error(
          "Wishlist loading failed:",
          error
        );
  
        Swal.fire({
          icon: "error",
          title: "Failed",
          text: "Unable to load wishlist.",
        });
  
      } finally {
  
        setLoading(false);
      }
    };
  
    // Initial wishlist load
    loadWishlist();
  
    // Update wishlist when FoodCard changes it
    const handleWishlistUpdate = () => {
      loadWishlist();
    };
  
    window.addEventListener(
      "wishlistUpdated",
      handleWishlistUpdate
    );
  
    return () => {
      window.removeEventListener(
        "wishlistUpdated",
        handleWishlistUpdate
      );
    };
  
  }, []);


  // =========================
  // REMOVE FROM WISHLIST
  // =========================

  const handleRemove = async (
    foodItemId,
    foodName
  ) => {

    try {

      await removeFromWishlist(foodItemId);

      setWishlistItems((prevItems) =>
        prevItems.filter(
          (item) =>
            item.foodItemId !== foodItemId
        )
      );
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

    } catch (error) {

      console.error(
        "Remove wishlist error:",
        error
      );

      Swal.fire({
        icon: "error",
        title: "Failed",
        text: "Unable to remove item from wishlist.",
      });

    }
  };


  // =========================
  // MOVE TO CART
  // =========================

  const handleMoveToCart = async (item) => {

    try {

      await addToCart(
        item.foodItemId,
        1
      );

      await loadCart();

      await removeFromWishlist(
        item.foodItemId
      );

      setWishlistItems((prevItems) =>
        prevItems.filter(
          (wishlistItem) =>
            wishlistItem.foodItemId !==
            item.foodItemId
        )
      );
      window.dispatchEvent(
        new Event("wishlistUpdated")
      );

      Swal.fire({
        icon: "success",
        title: "Added to Cart 🛒",
        text: `${item.name} moved to cart.`,
        timer: 1500,
        showConfirmButton: false,
      });

    } catch (error) {

      console.error(
        "Move to cart error:",
        error
      );

      Swal.fire({
        icon: "error",
        title: "Failed",
        text: "Unable to move item to cart.",
      });

    }
  };


  // =========================
  // LOADING
  // =========================

  if (loading) {

    return (
      <div className="wishlist-page-wrapper">

        <div className="max-width-container">

          <div className="wishlist-loading">

            <FaHeart />

            <p>
              Loading your wishlist...
            </p>

          </div>

        </div>

      </div>
    );
  }


  // =========================
  // LOGIN CHECK
  // =========================

  const token =
    localStorage.getItem("token");


  if (!token) {

    return (
      <div className="wishlist-page-wrapper">

        <div className="max-width-container">

          <div className="empty-wishlist-state">

            <div className="empty-heart-icon">

              <FaHeart
                color="#cbd5e1"
                size={54}
              />

            </div>

            <h2>
              Please Login First
            </h2>

            <p>
              Login to see and manage
              your favorite dishes.
            </p>

            <Link
              to="/login"
              className="explore-menu-btn"
            >
              Login
            </Link>

          </div>

        </div>

      </div>
    );
  }


  // =========================
  // MAIN WISHLIST
  // =========================

  return (

    <div className="wishlist-page-wrapper">

      <div className="max-width-container">

        {/* HEADER */}

        <div className="wishlist-header-box">

          <span className="page-top-label">
            SAVED FAVORITES
          </span>

          <h1>
            My Wishlist ({wishlistItems.length})
          </h1>

          <p>
            Quick access to all your favorite dishes
            saved for later.
          </p>

        </div>


        {/* EMPTY */}

        {wishlistItems.length === 0 ? (

          <div className="empty-wishlist-state">

            <div className="empty-heart-icon">

              <FaHeart
                color="#cbd5e1"
                size={54}
              />

            </div>

            <h2>
              Your Wishlist is Empty
            </h2>

            <p>
              Explore our delicious restaurants
              and save your favorite dishes here.
            </p>

            <Link
              to="/restaurant"
              className="explore-menu-btn"
            >
              Explore Restaurants
            </Link>

          </div>

        ) : (

          <div className="wishlist-grid-catalog">

            {wishlistItems.map((item) => {

              const image =
                imageMap[item.name] ||
                item.imageUrl ||
                "https://via.placeholder.com/500x350?text=Food";

              const price =
                item.discountPrice ||
                item.price;

              const rating =
                item.rating > 0
                  ? item.rating
                  : 4.8;

              return (

                <div
                  className="wishlist-card-item"
                  key={item.id}
                >

                  {/* IMAGE */}

                  <div className="wishlist-img-box">

                    <img
                      src={image}
                      alt={item.name}
                    />

                    <button
                      className="remove-heart-btn"
                      onClick={() =>
                        handleRemove(
                          item.foodItemId,
                          item.name
                        )
                      }
                    >

                      <FaHeart
                        color="#ef4444"
                      />

                    </button>

                  </div>


                  {/* DETAILS */}

                  <div className="wishlist-card-info">

                    <span className="restaurant-source">

                      {item.restaurantName ||
                        "MummyFoods Restaurant"}

                    </span>


                    <h3>
                      {item.name}
                    </h3>


                    <div className="wishlist-footer-row">

                      <div className="wishlist-price-rating">

                        <span className="wishlist-price">
                          ₹{price}
                        </span>


                        {item.discountPrice && (

                          <span className="wishlist-original-price">
                            ₹{item.price}
                          </span>

                        )}


                        <span className="wishlist-rating">

                          <FaStar
                            color="#22c55e"
                            size={11}
                          />

                          {rating}

                        </span>

                      </div>


                      {/* CART */}

                      <button
                        className="move-cart-btn"
                        onClick={() =>
                          handleMoveToCart(item)
                        }
                      >

                        <FaShoppingCart
                          size={13}
                        />

                        Move to Cart

                      </button>

                    </div>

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

export default Wishlist;