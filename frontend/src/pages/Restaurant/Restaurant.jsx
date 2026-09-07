import {
  useEffect,
  useState
} from "react";

import {
  useParams,
  useNavigate,
  useSearchParams
} from "react-router-dom";
import Swal from "sweetalert2";

import {
  FaSearch,
  FaArrowLeft,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaTruck,
  FaShoppingCart,
} from "react-icons/fa";

import RestaurantCard from "../../components/restaurants/RestaurantCard";

import {
  getAllRestaurants,
  getRestaurantById,
  getRestaurantFoods,
} from "../../services/restaurantService";

import { addToCart } from "../../services/cartService";

import restaurantImageMap from "../../utils/restaurantImageMapper";

import "../../components/restaurants/RestaurantSection.css";

function Restaurants() {
  const { restaurantId } = useParams();
  const navigate = useNavigate();

  // =====================================================
  // RESTAURANT LIST STATE
  // =====================================================

  const [restaurants, setRestaurants] = useState([]);

const [search, setSearch] = useState("");

const [searchParams] = useSearchParams();

  // =====================================================
  // RESTAURANT DETAIL STATE
  // =====================================================

  const [restaurant, setRestaurant] = useState(null);
  const [foods, setFoods] = useState([]);

  // =====================================================
  // COMMON STATE
  // =====================================================

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =====================================================
  // ADD TO CART STATE
  // =====================================================

  const [addingFoodId, setAddingFoodId] = useState(null);

  // =====================================================
  // LOAD RESTAURANT LIST
  // =====================================================

  useEffect(() => {
    if (restaurantId) {
      return;
    }

    const loadRestaurants = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getAllRestaurants();

        setRestaurants(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to load restaurants:", err);

        setError(
          "Failed to load restaurants. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    loadRestaurants();
  }, [restaurantId]);

  // =====================================================
  // LOAD RESTAURANT DETAIL
  // =====================================================

  useEffect(() => {
    if (!restaurantId) {
      return;
    }

    const loadRestaurantDetails = async () => {
      try {
        setLoading(true);
        setError("");

        setRestaurant(null);
        setFoods([]);

        // Get restaurant details
        const restaurantData =
          await getRestaurantById(restaurantId);

        setRestaurant(restaurantData);

        // Get restaurant food items
        try {
          const foodData =
            await getRestaurantFoods(restaurantId);

          setFoods(
            Array.isArray(foodData)
              ? foodData
              : []
          );
        } catch (foodError) {
          console.error(
            "Failed to load restaurant foods:",
            foodError
          );

          // Restaurant page should still open
          // even if food items are unavailable.
          setFoods([]);
        }
      } catch (err) {
        console.error(
          "Failed to load restaurant details:",
          err
        );

        setError(
          "Restaurant not found or failed to load."
        );
      } finally {
        setLoading(false);
      }
    };

    loadRestaurantDetails();
  }, [restaurantId]);

  // =====================================================
  // ADD FOOD TO CART
  // =====================================================

  const handleAddToCart = async (foodId) => {
    if (!foodId) {
      Swal.fire({
        icon: "error",
        title: "Unable to add",
        text: "Food item ID is missing.",
      });

      return;
    }

    try {
      setAddingFoodId(foodId);

      await addToCart(foodId, 1);

      await Swal.fire({
        icon: "success",
        title: "Added to Cart!",
        text: "Food item has been added to your cart.",
        timer: 1200,
        showConfirmButton: false,
      });
    } catch (err) {
      console.error(
        "Failed to add food to cart:",
        err
      );

      const status = err?.response?.status;

      if (status === 401 || status === 403) {
        Swal.fire({
          icon: "warning",
          title: "Login Required",
          text: "Please login to add items to your cart.",
          confirmButtonColor: "#FF6B35",
        }).then(() => {
          navigate("/login");
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Failed",
          text:
            err?.response?.data?.message ||
            "Unable to add food to cart. Please try again.",
          confirmButtonColor: "#FF6B35",
        });
      }
    } finally {
      setAddingFoodId(null);
    }
  };

  // =====================================================
  // SEARCH
  // =====================================================

 // =====================================================
// RESTAURANT SEARCH
// =====================================================

const searchText = search.trim().toLowerCase();

const filteredRestaurants = restaurants.filter((item) => {
  const name = String(item?.name || "").toLowerCase();
  const ownerName = String(item?.ownerName || "").toLowerCase();
  const city = String(item?.city || "").toLowerCase();
  const state = String(item?.state || "").toLowerCase();
  const address = String(item?.address || "").toLowerCase();
  const email = String(item?.email || "").toLowerCase();

  return (
    name.includes(searchText) ||
    ownerName.includes(searchText) ||
    city.includes(searchText) ||
    state.includes(searchText) ||
    address.includes(searchText) ||
    email.includes(searchText)
  );
});

  // =====================================================
// READ SEARCH FROM NAVBAR
// =====================================================

useEffect(() => {
  const query = searchParams.get("search");

  if (query !== null) {
    setSearch(query);
  }
}, [searchParams]);
  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div
        className="restaurants-message"
        style={{
          padding: "80px 20px",
          textAlign: "center",
        }}
      >
        <h2>Loading restaurant...</h2>
      </div>
    );
  }

  // =====================================================
  // ERROR
  // =====================================================

  if (error) {
    return (
      <div
        className="restaurants-message"
        style={{
          padding: "80px 20px",
          textAlign: "center",
        }}
      >
        <h2>{error}</h2>

        <button
          onClick={() => navigate("/restaurant")}
          style={{
            marginTop: "20px",
            padding: "12px 24px",
            border: "none",
            borderRadius: "10px",
            background: "#FF6B35",
            color: "#fff",
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          Back to Restaurants
        </button>
      </div>
    );
  }

  // =====================================================
  // RESTAURANT DETAIL PAGE
  // =====================================================

  if (restaurantId) {
    if (!restaurant) {
      return (
        <div className="restaurants-message">
          Restaurant not found.
        </div>
      );
    }

    const image =
      restaurantImageMap[restaurant.name] ||
      restaurant.imageUrl ||
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200";

    return (
      <div
        style={{
          background: "#f8f9fb",
          minHeight: "100vh",
          paddingBottom: "60px",
        }}
      >
        {/* =========================
            BACK BUTTON
        ========================= */}

        <div
          style={{
            maxWidth: "1300px",
            margin: "0 auto",
            padding: "25px 30px 15px",
          }}
        >
          <button
            onClick={() => navigate("/restaurant")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              border: "none",
              background: "transparent",
              color: "#FF6B35",
              fontSize: "16px",
              fontWeight: "600",
              cursor: "pointer",
              padding: "0",
            }}
          >
            <FaArrowLeft />
            Back to Restaurants
          </button>
        </div>

        {/* =========================
            RESTAURANT HERO
        ========================= */}

        <div
          style={{
            maxWidth: "1300px",
            margin: "0 auto",
            padding: "0 30px",
          }}
        >
          <div
            style={{
              position: "relative",
              height: "400px",
              overflow: "hidden",
              borderRadius: "24px",
              background: "#111827",
            }}
          >
            <img
              src={image}
              alt={restaurant.name}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />

            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to top, rgba(0,0,0,.8), rgba(0,0,0,.15))",
              }}
            />

            <div
              style={{
                position: "absolute",
                left: "35px",
                right: "35px",
                bottom: "30px",
                color: "#fff",
              }}
            >
              <div
                style={{
                  display: "inline-block",
                  background: "#FF6B35",
                  padding: "7px 14px",
                  borderRadius: "20px",
                  fontSize: "13px",
                  fontWeight: "700",
                  marginBottom: "12px",
                }}
              >
                {restaurant.active
                  ? "🟢 Open"
                  : "🔴 Closed"}
              </div>

              <h1
                style={{
                  margin: "0 0 10px",
                  fontSize: "42px",
                  fontWeight: "800",
                }}
              >
                {restaurant.name}
              </h1>

              <p
                style={{
                  margin: "0 0 12px",
                  fontSize: "18px",
                  opacity: ".95",
                }}
              >
                Owned by {restaurant.ownerName}
              </p>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "20px",
                  fontSize: "15px",
                  fontWeight: "600",
                }}
              >
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "7px",
                  }}
                >
                  <FaMapMarkerAlt />

                  {restaurant.address}

                  {restaurant.address &&
                  restaurant.city
                    ? ", "
                    : ""}

                  {restaurant.city}

                  {restaurant.state
                    ? `, ${restaurant.state}`
                    : ""}
                </span>

                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "7px",
                  }}
                >
                  <FaTruck />
                  Fast Delivery
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* =========================
            RESTAURANT INFORMATION
        ========================= */}

        <div
          style={{
            maxWidth: "1300px",
            margin: "25px auto 0",
            padding: "0 30px",
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: "20px",
              padding: "30px",
              boxShadow:
                "0 8px 25px rgba(0,0,0,.06)",
            }}
          >
            <h2
              style={{
                margin: "0 0 20px",
                color: "#172033",
                fontSize: "28px",
              }}
            >
              About {restaurant.name}
            </h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "20px",
              }}
            >
              <div>
                <strong>Owner</strong>
                <p>{restaurant.ownerName || "N/A"}</p>
              </div>

              <div>
                <strong>Address</strong>
                <p>
                  {restaurant.address || "N/A"}
                </p>
              </div>

              <div>
                <strong>City</strong>
                <p>{restaurant.city || "N/A"}</p>
              </div>

              <div>
                <strong>Phone</strong>
                <p
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "7px",
                  }}
                >
                  <FaPhone />
                  {restaurant.phone || "N/A"}
                </p>
              </div>

              <div>
                <strong>Email</strong>
                <p
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "7px",
                  }}
                >
                  <FaEnvelope />
                  {restaurant.email || "N/A"}
                </p>
              </div>

              <div>
                <strong>Status</strong>
                <p
                  style={{
                    color: restaurant.active
                      ? "#16a34a"
                      : "#dc2626",
                    fontWeight: "700",
                  }}
                >
                  {restaurant.active
                    ? "Open"
                    : "Closed"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* =========================
            FOOD MENU
        ========================= */}

        <div
          style={{
            maxWidth: "1300px",
            margin: "25px auto 0",
            padding: "0 30px",
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: "20px",
              padding: "30px",
              boxShadow:
                "0 8px 25px rgba(0,0,0,.06)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "15px",
                marginBottom: "25px",
              }}
            >
              <h2
                style={{
                  margin: 0,
                  color: "#172033",
                  fontSize: "28px",
                }}
              >
                Menu
              </h2>

              <button
                onClick={() => navigate("/cart")}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  border: "none",
                  background: "#FF6B35",
                  color: "#fff",
                  padding: "10px 18px",
                  borderRadius: "10px",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                <FaShoppingCart />
                View Cart
              </button>
            </div>

            {foods.length === 0 ? (
              <div
                style={{
                  padding: "35px 20px",
                  textAlign: "center",
                  background: "#fafafa",
                  borderRadius: "14px",
                  color: "#777",
                }}
              >
                <h3>No food items available</h3>

                <p>
                  This restaurant has no menu items
                  available right now.
                </p>
              </div>
            ) : (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit, minmax(260px, 1fr))",
                  gap: "20px",
                }}
              >
                {foods.map((food) => (
                  <div
                    key={food.id}
                    style={{
                      border: "1px solid #eee",
                      borderRadius: "16px",
                      overflow: "hidden",
                      background: "#fff",
                    }}
                  >
                    {food.imageUrl && (
                      <img
                        src={food.imageUrl}
                        alt={food.name}
                        style={{
                          width: "100%",
                          height: "180px",
                          objectFit: "cover",
                          display: "block",
                        }}
                      />
                    )}

                    <div
                      style={{
                        padding: "18px",
                      }}
                    >
                      <h3
                        style={{
                          margin: "0 0 8px",
                          fontSize: "20px",
                        }}
                      >
                        {food.name}
                      </h3>

                      {food.description && (
                        <p
                          style={{
                            margin: "0 0 12px",
                            color: "#777",
                            lineHeight: "1.5",
                          }}
                        >
                          {food.description}
                        </p>
                      )}

                      <div
                        style={{
                          display: "flex",
                          justifyContent:
                            "space-between",
                          alignItems: "center",
                          gap: "12px",
                          flexWrap: "wrap",
                        }}
                      >
                        <strong
                          style={{
                            color: "#FF6B35",
                            fontSize: "18px",
                          }}
                        >
                          ₹{food.price ?? "N/A"}
                        </strong>

                        {food.active !== undefined && (
                          <span
                            style={{
                              color: food.active
                                ? "#16a34a"
                                : "#dc2626",
                              fontWeight: "600",
                              fontSize: "14px",
                            }}
                          >
                            {food.active
                              ? "Available"
                              : "Unavailable"}
                          </span>
                        )}
                      </div>

                      {/* ADD TO CART */}

                      <button
                        onClick={() =>
                          handleAddToCart(food.id)
                        }
                        disabled={
                          food.active === false ||
                          addingFoodId === food.id
                        }
                        style={{
                          width: "100%",
                          marginTop: "15px",
                          border: "none",
                          background:
                            food.active === false
                              ? "#ccc"
                              : addingFoodId === food.id
                              ? "#f39a76"
                              : "#FF6B35",
                          color: "#fff",
                          padding: "12px",
                          borderRadius: "10px",
                          fontWeight: "700",
                          fontSize: "15px",
                          cursor:
                            food.active === false ||
                            addingFoodId === food.id
                              ? "not-allowed"
                              : "pointer",
                          transition: ".2s",
                        }}
                      >
                        {addingFoodId === food.id
                          ? "Adding..."
                          : food.active === false
                          ? "Unavailable"
                          : "ADD +"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
// =====================================================
// RESTAURANT LIST PAGE
// =====================================================

return (
  <div className="restaurants-page">

    {/* =========================
        RESTAURANT HERO / HEADER
    ========================= */}

    <section className="restaurant-hero">

      <div className="restaurant-badge">
        <span className="restaurant-badge-icon">
          🍴
        </span>

        <span>YOUR FOOD, YOUR WAY</span>
      </div>

      <h1>
        Explore <span>Restaurants</span>
      </h1>

      <p>
        Discover delicious food from our
        top-rated restaurants near you.
      </p>

      {/* =========================
          RESTAURANT SEARCH
      ========================= */}

<div className="restaurant-search-box">

<FaSearch className="restaurant-search-icon" />

<input
  type="search"
  placeholder="Search restaurants..."
  value={search}
  onChange={(e) => {
    setSearch(e.target.value);
  }}
  autoComplete="off"
  aria-label="Search restaurants"
/>

</div>

    </section>


    {/* =========================
        RESTAURANT LIST
    ========================= */}

    {filteredRestaurants.length === 0 ? (

      <div className="restaurants-message">
        No restaurants found.
      </div>

    ) : (

      <div className="restaurant-grid">

        {filteredRestaurants.map((restaurant) => (

          <RestaurantCard
            key={restaurant.id}
            restaurant={restaurant}
          />

        ))}

      </div>

    )}

  </div>
);
}

export default Restaurants;