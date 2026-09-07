import { useEffect, useState } from "react";

import "./FoodSection.css";

import FoodCard from "./FoodCard";
import FoodModal from "./FoodModal";

import { getAllFoods } from "../../services/foodService";

function FoodSection({
  selectedCategoryId = null,
  searchTerm = "",
}) {

  const [selectedFood, setSelectedFood] =
    useState(null);

  const [foods, setFoods] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");


  // =========================
  // OPEN FOOD MODAL
  // =========================

  const openModal = (food) => {
    setSelectedFood(food);
  };


  // =========================
  // CLOSE FOOD MODAL
  // =========================

  const closeModal = () => {
    setSelectedFood(null);
  };


  // =========================
  // FETCH FOODS
  // =========================

  useEffect(() => {

    const fetchFoods = async () => {

      try {

        setLoading(true);
        setError("");

        const data =
          await getAllFoods();

        console.log(
          "Foods Response:",
          data
        );

        setFoods(
          Array.isArray(data)
            ? data
            : []
        );

      } catch (err) {

        console.error(
          "Food Error:",
          err
        );

        setError(
          "Failed to load foods."
        );

      } finally {

        setLoading(false);

      }

    };

    fetchFoods();

  }, []);


  // =========================
  // NORMALIZE SEARCH
  // =========================

  const normalizedSearch =
    searchTerm
      .trim()
      .toLowerCase();


  // =========================
  // FILTER FOODS
  // =========================

  const filteredFoods =
    foods.filter((food) => {

      // CATEGORY FILTER
      const categoryMatch =
        selectedCategoryId === null ||
        selectedCategoryId === undefined ||
        Number(food.categoryId) ===
          Number(selectedCategoryId);

      if (!categoryMatch) {
        return false;
      }


      // SEARCH FILTER
      if (!normalizedSearch) {
        return true;
      }

      const foodName =
        String(
          food.name ||
          food.foodName ||
          ""
        ).toLowerCase();

      const description =
        String(
          food.description || ""
        ).toLowerCase();

      const categoryName =
        String(
          food.categoryName || ""
        ).toLowerCase();

      const restaurantName =
        String(
          food.restaurantName ||
          food.restaurant?.name ||
          ""
        ).toLowerCase();

      return (
        foodName.includes(
          normalizedSearch
        ) ||
        description.includes(
          normalizedSearch
        ) ||
        categoryName.includes(
          normalizedSearch
        ) ||
        restaurantName.includes(
          normalizedSearch
        )
      );

    });


  // =========================
  // LOADING
  // =========================

  if (loading) {

    return (
      <section className="food-section">

        <h2
          style={{
            textAlign: "center",
          }}
        >
          Loading Foods...
        </h2>

      </section>
    );

  }


  // =========================
  // ERROR
  // =========================

  if (error) {

    return (
      <section className="food-section">

        <h2
          style={{
            textAlign: "center",
            color: "red",
          }}
        >
          {error}
        </h2>

      </section>
    );

  }


  return (
    <>

      {/* =========================
          FOOD SECTION
      ========================= */}

      <section className="food-section">

        <div className="food-heading">

          <span>
            {normalizedSearch
              ? "🔎 Matching Foods"
              : "🔥 Today's Special"}
          </span>

          <h2>
            {normalizedSearch
              ? "Food Search Results"
              : "Popular Foods"}
          </h2>

          <p>
            {normalizedSearch
              ? `${filteredFoods.length} food${
                  filteredFoods.length !== 1
                    ? "s"
                    : ""
                } found`
              : "Freshly prepared dishes loved by our customers."}
          </p>

        </div>


        {/* =========================
            FOOD GRID
        ========================= */}

        <div className="food-grid">

          {filteredFoods.length === 0 ? (

            <div
              style={{
                width: "100%",
                textAlign: "center",
                padding: "40px 20px",
              }}
            >

              <h3>
                No Foods Found
              </h3>

              <p>
                No food is available matching
                "{searchTerm}".
              </p>

            </div>

          ) : (

            filteredFoods.map(
              (food) => (

                <FoodCard
                  key={food.id}
                  food={food}
                  onClick={() =>
                    openModal(food)
                  }
                />

              )
            )

          )}

        </div>

      </section>


      {/* =========================
          FOOD MODAL
      ========================= */}

      {selectedFood && (

        <FoodModal
          food={selectedFood}
          onClose={closeModal}
        />

      )}

    </>
  );
}

export default FoodSection;