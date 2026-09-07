import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import RestaurantSection from "../../components/restaurants/RestaurantSection";
import CategorySection from "../../components/categories/CategorySection";
import FoodSection from "../../components/foods/FoodSection";

import "./Home.css";

function Home() {
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);

  const [searchParams] = useSearchParams();

  const searchTerm = (searchParams.get("search") || "").trim();

  // =========================================
  // AUTO SCROLL TO SEARCH RESULTS
  // =========================================
  useEffect(() => {
    if (!searchTerm) return;

    const timer = setTimeout(() => {
      document
        .getElementById("home-search-results")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    }, 150);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // =========================================
  // CLEAR CATEGORY WHEN SEARCHING
  // =========================================
  useEffect(() => {
    if (searchTerm) {
      setSelectedCategoryId(null);
    }
  }, [searchTerm]);

  return (
    <div className="home-page">

      {/* =========================================
          HERO SECTION
      ========================================= */}
      <section className="hero-section">

        <div className="hero-left">

          <span className="hero-tag">
            🍲 Fresh & Healthy Food
          </span>

          <h1>
            Homemade Taste
            <br />
            Delivered To
            <span> Your Door</span>
          </h1>

          <p>
            Enjoy delicious home-style meals prepared with fresh
            ingredients, delivered quickly with love and care.
          </p>

          <div className="hero-buttons">

            <button
              type="button"
              className="order-btn"
              onClick={() => {
                document
                  .getElementById("food-section")
                  ?.scrollIntoView({
                    behavior: "smooth",
                  });
              }}
            >
              Order Now
            </button>

            <button
              type="button"
              className="menu-btn-hero"
              onClick={() => {
                document
                  .getElementById("food-section")
                  ?.scrollIntoView({
                    behavior: "smooth",
                  });
              }}
            >
              Explore Menu
            </button>

          </div>
        </div>

        {/* =========================================
            HERO RIGHT
        ========================================= */}
        <div className="hero-right">

          <div className="hero-food-image">
            <img
              src="https://images.unsplash.com/photo-1543353071-10c8ba85a904?w=900&q=80"
              alt="Delicious Gourmet Meal Spread"
            />
          </div>

          <div className="hero-stat-card hero-card-rating">
            <span className="hero-stat-icon">
              ⭐
            </span>

            <div>
              <strong>4.9 Rating</strong>
              <small>Loved by customers</small>
            </div>
          </div>

          <div className="hero-stat-card hero-card-delivery">
            <span className="hero-stat-icon">
              🚚
            </span>

            <div>
              <strong>30 Min Delivery</strong>
              <small>Fast & fresh delivery</small>
            </div>
          </div>

          <div className="hero-stat-card hero-card-best">
            <span className="hero-stat-icon">
              🔥
            </span>

            <div>
              <strong>Bestseller</strong>
              <small>Popular food choices</small>
            </div>
          </div>

          <div className="hero-stat-card hero-card-price">
            <span className="hero-stat-icon">
              ₹
            </span>

            <div>
              <strong>₹249 Only</strong>
              <small>Delicious & affordable</small>
            </div>
          </div>

        </div>
      </section>


      {/* =========================================
          SEARCH RESULTS
      ========================================= */}
      <div
        id="home-search-results"
        className="home-search-results"
      >

        {searchTerm && (
          <div className="home-search-result-title">

            <span>🔎 Search Results</span>

            <h2>
              Results for "{searchTerm}"
            </h2>

            <p>
              Showing restaurants and foods matching your search.
            </p>

          </div>
        )}


        {/* =========================================
            HOME RESTAURANTS
            IMPORTANT:
            Separate wrapper prevents Restaurants page
            CSS from breaking Home page.
        ========================================= */}
        <section className="home-restaurants-area">

          <RestaurantSection
            searchTerm={searchTerm}
          />

        </section>


        {/* =========================================
            CATEGORIES
        ========================================= */}
        {!searchTerm && (
          <section className="home-categories-area">

            <CategorySection
              selectedCategoryId={selectedCategoryId}
              onSelectCategory={setSelectedCategoryId}
            />

          </section>
        )}


        {/* =========================================
            FOODS
        ========================================= */}
        <section
          id="food-section"
          className="home-food-area"
        >

          <FoodSection
            selectedCategoryId={selectedCategoryId}
            searchTerm={searchTerm}
          />

        </section>

      </div>

    </div>
  );
}

export default Home;