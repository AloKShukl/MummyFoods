import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaHeart,
  FaMapMarkerAlt,
  FaStar,
  FaTruck,
} from "react-icons/fa";

import restaurantImageMap from "../../utils/restaurantImageMapper";

function RestaurantCard({ restaurant }) {
  const navigate = useNavigate();

  const [liked, setLiked] = useState(false);

  const image =
    restaurantImageMap[restaurant.name] ||
    restaurant.imageUrl ||
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800";

  const handleWishlist = (event) => {
    event.stopPropagation();
    setLiked((previous) => !previous);
  };

  const handleViewMenu = () => {
    navigate(`/restaurant/${restaurant.id}`);
  };

  return (
    <article className="restaurant-card">

      {/* =========================
          IMAGE
      ========================= */}

      <div className="restaurant-image">

        <img
          src={image}
          alt={restaurant.name || "Restaurant"}
          loading="lazy"
        />

        {/* Wishlist */}

        <button
          type="button"
          className={`wishlist-btn ${
            liked ? "liked" : ""
          }`}
          onClick={handleWishlist}
          aria-label={
            liked
              ? "Remove from wishlist"
              : "Add to wishlist"
          }
        >
          <FaHeart />
        </button>

        {/* Rating */}

        <span className="rating">
          <FaStar color="#FFB400" />
          <span>4.8</span>
        </span>

        {/* Status */}

        <span
          className={`status ${
            restaurant.active
              ? ""
              : "status-closed"
          }`}
        >
          {restaurant.active ? "Open" : "Closed"}
        </span>

      </div>

      {/* =========================
          CONTENT
      ========================= */}

      <div className="restaurant-content">

        <h3>
          {restaurant.name || "Restaurant"}
        </h3>

        <p>
          Owner : {restaurant.ownerName || "N/A"}
        </p>

        {/* Location */}

        <div className="restaurant-footer">

          <span>
            <FaMapMarkerAlt />

            <span>
              {restaurant.address || "Address unavailable"}

              {restaurant.address &&
              restaurant.city
                ? ", "
                : ""}

              {restaurant.city || ""}
            </span>
          </span>

        </div>

        {/* Delivery */}

        <div className="restaurant-delivery">

          <FaTruck />

          <span>
            Fast Delivery
          </span>

        </div>

        {/* View Menu */}

        <button
          type="button"
          className="view-menu-btn"
          onClick={handleViewMenu}
        >
          View Menu →
        </button>

      </div>

    </article>
  );
}

export default RestaurantCard;