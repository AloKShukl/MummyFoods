// import { useEffect, useState } from "react";

// import { getAllRestaurants } from "../../services/restaurantService";
// import RestaurantCard from "./RestaurantCard";

// import "./RestaurantSection.css";

// function RestaurantSection({ searchTerm = "" }) {
//   const [restaurants, setRestaurants] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     let mounted = true;

//     const fetchRestaurants = async () => {
//       try {
//         setLoading(true);

//         const data = await getAllRestaurants();

//         console.log("Restaurants:", data);

//         if (!mounted) return;

//         setRestaurants(Array.isArray(data) ? data : []);
//       } catch (error) {
//         console.error("Restaurant Error:", error);

//         if (mounted) {
//           setRestaurants([]);
//         }
//       } finally {
//         if (mounted) {
//           setLoading(false);
//         }
//       }
//     };



//     fetchRestaurants();

//     return () => {
//       mounted = false;
//     };
//   }, []);
//     // =========================
//   // SEARCH FILTER
//   // =========================

//   const normalizedSearch = searchTerm.trim().toLowerCase();

//   const filteredRestaurants = restaurants.filter((restaurant) => {
//     if (!normalizedSearch) {
//       return true;
//     }

//     const restaurantName = String(
//       restaurant.name ||
//         restaurant.restaurantName ||
//         ""
//     ).toLowerCase();

//     const description = String(
//       restaurant.description || ""
//     ).toLowerCase();

//     const cuisine = String(
//       restaurant.cuisine ||
//         restaurant.cuisineName ||
//         ""
//     ).toLowerCase();

//     return (
//       restaurantName.includes(normalizedSearch) ||
//       description.includes(normalizedSearch) ||
//       cuisine.includes(normalizedSearch)
//     );
//   });

//   if (loading) {
//     return (
//       <section className="restaurant-section">
//         <div className="restaurant-loading">
//           Loading Restaurants...
//         </div>
//       </section>
//     );
//   }

//   return (
//     <section className="restaurant-section">
//       {/* =========================
//           HEADING
//       ========================= */}

//       <div className="section-heading">
//         <span>🍽 Trending</span>

//         <h2>
//   {normalizedSearch
//     ? `Restaurant Results for "${searchTerm}"`
//     : "Top Restaurants Near You"}
// </h2>

// <p>
//   {normalizedSearch
//     ? `${filteredRestaurants.length} restaurant${
//         filteredRestaurants.length !== 1 ? "s" : ""
//       } found`
//     : "Discover popular restaurants near you."}
// </p>
//       </div>

//       {/* =========================
//           RESTAURANT GRID
//       ========================= */}

// {filteredRestaurants.length === 0 ? (
//         <div className="restaurant-empty">
//           <div className="restaurant-empty-icon">🍽️</div>

//           <h3>No Restaurants Found</h3>

//           <p>
//             No restaurants are currently available.
//           </p>
//         </div>
//       ) : (
//         <div className="restaurant-grid">
//           {filteredRestaurants.map((restaurant) => (
//             <RestaurantCard
//               key={restaurant.id}
//               restaurant={restaurant}
//             />
//           ))}
//         </div>
//       )}
//     </section>
//   );
// }

// export default RestaurantSection;
import { useEffect, useState } from "react";

import { getAllRestaurants } from "../../services/restaurantService";
import RestaurantCard from "./RestaurantCard";

import "./RestaurantSection.css";

function RestaurantSection({ searchTerm = "" }) {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [liveSearch, setLiveSearch] = useState(searchTerm);

  useEffect(() => {
    setLiveSearch(searchTerm);
  }, [searchTerm]);

  // Global live search event listener
  useEffect(() => {
    const handleGlobalSearch = (e) => {
      setLiveSearch(e.detail || "");
    };

    window.addEventListener("globalSearch", handleGlobalSearch);
    return () => {
      window.removeEventListener("globalSearch", handleGlobalSearch);
    };
  }, []);

  useEffect(() => {
    let mounted = true;

    const fetchRestaurants = async () => {
      try {
        setLoading(true);

        const data = await getAllRestaurants();

        if (!mounted) return;

        setRestaurants(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Restaurant Error:", error);

        if (mounted) {
          setRestaurants([]);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    fetchRestaurants();

    return () => {
      mounted = false;
    };
  }, []);

  // =========================
  // SEARCH FILTER
  // =========================

  const normalizedSearch = String(liveSearch || "").trim().toLowerCase();

  const filteredRestaurants = restaurants.filter((restaurant) => {
    if (!normalizedSearch) {
      return true;
    }

    const restaurantName = String(
      restaurant.name ||
        restaurant.restaurantName ||
        ""
    ).toLowerCase();

    const ownerName = String(
      restaurant.ownerName || ""
    ).toLowerCase();

    const city = String(
      restaurant.city || ""
    ).toLowerCase();

    const state = String(
      restaurant.state || ""
    ).toLowerCase();

    const address = String(
      restaurant.address || ""
    ).toLowerCase();

    const email = String(
      restaurant.email || ""
    ).toLowerCase();

    const description = String(
      restaurant.description || ""
    ).toLowerCase();

    const cuisine = String(
      restaurant.cuisine ||
        restaurant.cuisineName ||
        ""
    ).toLowerCase();

    return (
      restaurantName.includes(normalizedSearch) ||
      ownerName.includes(normalizedSearch) ||
      city.includes(normalizedSearch) ||
      state.includes(normalizedSearch) ||
      address.includes(normalizedSearch) ||
      email.includes(normalizedSearch) ||
      description.includes(normalizedSearch) ||
      cuisine.includes(normalizedSearch)
    );
  });

  if (loading) {
    return (
      <section className="restaurant-section">
        <div className="restaurant-loading" style={{ textAlign: "center", padding: "40px" }}>
          Loading Restaurants...
        </div>
      </section>
    );
  }

  return (
    <section className="restaurant-section">
      {/* =========================
          HEADING
      ========================= */}

      <div className="section-heading">
        <span>
          {normalizedSearch ? "🔎 Matching Restaurants" : "🍽 Trending"}
        </span>

        <h2>
          {normalizedSearch
            ? "Restaurant Search Results"
            : "Top Restaurants Near You"}
        </h2>

        <p>
          {normalizedSearch
            ? `${filteredRestaurants.length} restaurant${
                filteredRestaurants.length !== 1 ? "s" : ""
              } found for "${liveSearch}"`
            : "Discover popular restaurants near you."}
        </p>
      </div>

      {/* =========================
          RESTAURANT GRID / EMPTY STATE
      ========================= */}

      {filteredRestaurants.length === 0 ? (
        <div className="restaurant-empty">
          <div className="restaurant-empty-icon">🍽️</div>

          <h3>No Restaurants Found</h3>

          <p>
            {normalizedSearch
              ? `No restaurants available matching "${liveSearch}".`
              : "No restaurants are currently available."}
          </p>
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
    </section>
  );
}

export default RestaurantSection;