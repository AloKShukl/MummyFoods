import { useEffect, useState } from "react";
import "./CategorySection.css";

import { getAllCategories } from "../../services/categoryService";

const getCleanImageUrl = (url) => {
  if (!url) return "";

  const value = String(url).trim();

  // Markdown: [text](https://...)
  const markdownMatch = value.match(
    /^\[.*?\]\((https?:\/\/[^)]+)\)$/
  );

  if (markdownMatch) {
    return markdownMatch[1];
  }

  // [https://...]
  if (value.startsWith("[") && value.endsWith("]")) {
    return value.slice(1, -1);
  }

  return value;
};

function CategorySection({
  selectedCategoryId = null,
  onSelectCategory = () => {},
}) {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getAllCategories();

        const activeCategories = data.filter(
          (category) => category.active
        );

        setCategories(activeCategories);
      } catch (error) {
        console.error("Category Error:", error);
        setError("Failed to load categories.");
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const handleCategoryClick = (category) => {
    if (selectedCategoryId === category.id) {
      onSelectCategory(null);
    } else {
      onSelectCategory(category.id);
    }
  };

  return (
    <section className="category-section">
      <div className="category-header">
        <span>🍴 Explore</span>

        <h2>Popular Categories</h2>

        <p>
          Discover your favourite food from our delicious collection.
        </p>
      </div>

      {loading && (
        <p style={{ textAlign: "center", color: "#64748b" }}>
          Loading Categories...
        </p>
      )}

      {error && (
        <p
          style={{
            textAlign: "center",
            color: "#ef4444",
          }}
        >
          {error}
        </p>
      )}

      {!loading && !error && (
        <div className="category-grid">
          {categories.map((category) => {
            const imageUrl = getCleanImageUrl(category.imageUrl);

            return (
              <div
                key={category.id}
                className={`category-card ${
                  selectedCategoryId === category.id ? "active" : ""
                }`}
                onClick={() => handleCategoryClick(category)}
              >
                <div className="category-image">
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={category.name}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        width: "100%",
                        height: "100%",
                        background: "#f1f5f9",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#94a3b8",
                        fontWeight: 600,
                      }}
                    >
                      No Image
                    </div>
                  )}

                  <div className="category-overlay">
                    <span>Explore</span>
                  </div>
                </div>

                <div className="category-content">
                  <h4>{category.name}</h4>

                  <p>{category.restaurantName || "N/A"}</p>

                  <button
                    type="button"
                    className="category-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCategoryClick(category);
                    }}
                  >
                    View Foods →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default CategorySection;