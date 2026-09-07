import { useEffect, useState } from "react";
import {
    FaShoppingCart,
    FaStar,
    FaTimes,
} from "react-icons/fa";
import Swal from "sweetalert2";

import "./QuickViewModal.css";
import restaurantImageMap from "../../utils/restaurantImageMapper";
import { useCart } from "../../context/CartContext";
import { addToCart } from "../../services/cartService";
import { getRestaurantFoods } from "../../services/restaurantService";

function QuickViewModal({ restaurant, onClose }) {

  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  const { loadCart } = useCart();

  useEffect(() => {

    const fetchFoods = async () => {

      try {

        const data = await getRestaurantFoods(restaurant.id);
        setFoods(data);

      } catch (error) {

        console.error(error);

      } finally {

        setLoading(false);

      }

    };

    fetchFoods();

  }, [restaurant]);

  const handleAddToCart = async (food) => {

    try {

      await addToCart(food.id, 1);

      await loadCart();

      // Modal close
      onClose();

      // Toast
      setTimeout(() => {

        Swal.fire({
          toast: true,
          position: "top-end",
          icon: "success",
          title: `${food.name} added to cart`,
          showConfirmButton: false,
          timer: 1800,
          timerProgressBar: true,
        });

      }, 100);

    } catch (error) {

      console.error(error);

      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Unable to add item.",
      });

    }

  };

  const image =
  restaurantImageMap[restaurant.name] ||
  restaurant.imageUrl;
  return (

    <div
      className="modal-overlay"
      onClick={onClose}
    >

      <div
        className="quick-modal"
        onClick={(e) => e.stopPropagation()}
      >

        <button
          className="close-modal"
          onClick={onClose}
        >
          <FaTimes />
        </button>

        <div className="modal-image">

          <img
            src={image}
            alt={restaurant.name}
          />

        </div>

        <div className="modal-content">

          <h2>{restaurant.name}</h2>

          <p>
            {restaurant.address}, {restaurant.city}
          </p>

          <hr />

          {loading ? (

            <h4>Loading Menu...</h4>

          ) : (

            foods.map((food) => (

              <div
                key={food.id}
                className="food-row"
              >

                <div>

                  <h4>{food.name}</h4>

                  <small>{food.categoryName}</small>

                  <div>

                    <FaStar color="#ffb400" />

                    {" "}

                    {food.rating || 4.8}

                  </div>

                  <strong>

                    ₹{food.discountPrice || food.price}

                  </strong>

                </div>

                <button
                  className="add-cart-btn"
                  onClick={() => handleAddToCart(food)}
                >

                  <FaShoppingCart />

                  Add

                </button>

              </div>

            ))

          )}

        </div>

      </div>

    </div>

  );

}

export default QuickViewModal;