import { useEffect, useState } from "react";
import {
  getAllCategories,
  createCategory,
  deleteCategory,
  toggleCategoryStatus,
} from "../../services/categoryService";
import "./AdminCategories.css";

/* =========================
   CLEAN IMAGE URL
========================= */
const getCleanImageUrl = (url) => {
  if (!url || typeof url !== "string") return "";

  let cleanUrl = url.trim();

  // [text](url) format
  const markdownMatch = cleanUrl.match(
    /^\[.*?\]\((https?:\/\/[^)]+)\)$/
  );

  if (markdownMatch) {
    cleanUrl = markdownMatch[1];
  }

  // [url] format
  if (
    cleanUrl.startsWith("[") &&
    cleanUrl.endsWith("]") &&
    !cleanUrl.includes("](")
  ) {
    cleanUrl = cleanUrl.slice(1, -1);
  }

  // Escaped markdown characters remove karo
  cleanUrl = cleanUrl
    .replace(/\\_/g, "_")
    .replace(/\\&/g, "&");

  return cleanUrl.trim();
};


/* =========================
   FALLBACK IMAGE
========================= */

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80";


function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Edit modal
  const [editingCategory, setEditingCategory] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);

  // Success message
  const [successMessage, setSuccessMessage] = useState("");


  /* =========================
     FETCH CATEGORIES
  ========================= */

  useEffect(() => {
    fetchCategories();
  }, []);


  const fetchCategories = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllCategories();

      console.log("RAW CATEGORIES:", data);

      const cleanedCategories = data.map((category) => ({
        ...category,
        imageUrl: getCleanImageUrl(category.imageUrl),
      }));

      console.log("CLEANED CATEGORIES:", cleanedCategories);

      setCategories(cleanedCategories);

    } catch (err) {
      console.error("CATEGORY FETCH ERROR:", err);
      setError("Failed to load categories.");
    } finally {
      setLoading(false);
    }
  };


  /* =========================
     OPEN EDIT
  ========================= */

  const handleEdit = (category) => {
    setEditingCategory({
      ...category,
      imageUrl: getCleanImageUrl(category.imageUrl),
    });

    setShowEditModal(true);
  };
  // =========================
// ADD CATEGORY
// =========================

const handleAddCategory = () => {
  setEditingCategory({
    name: "",
    imageUrl: "",
    restaurantId: "",
    active: true,
  });

  setShowEditModal(true);
};


  /* =========================
     CLOSE EDIT
  ========================= */

  const handleCloseEdit = () => {
    setEditingCategory(null);
    setShowEditModal(false);
  };


  /* =========================
     SAVE EDIT
  ========================= */

  const handleSaveEdit = async () => {
    if (!editingCategory) return;

    const name = editingCategory.name?.trim();
    const restaurantId = Number(editingCategory.restaurantId);

    if (!name) {
      alert("Category name is required.");
      return;
    }

    if (!restaurantId || restaurantId < 1) {
      alert("Valid Restaurant ID is required.");
      return;
    }

    try {
      const cleanImageUrl = getCleanImageUrl(
        editingCategory.imageUrl
      );

      const requestBody = {
        name,
        imageUrl: cleanImageUrl,
        restaurantId,
      };

      const isEdit = Boolean(editingCategory.id);
      let savedCategory;

      if (isEdit) {
        const token = localStorage.getItem("token");
        const response = await fetch(
          `http://localhost:8080/api/v1/categories/${editingCategory.id}`,
          {
            method: "PUT",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
              Accept: "*/*",
            },
            body: JSON.stringify(requestBody),
          }
        );

        if (!response.ok) {
          const errorText = await response.text();
          console.error(
            "CATEGORY UPDATE ERROR:",
            response.status,
            errorText
          );
          throw new Error("Category update failed");
        }

        savedCategory = await response.json();
      } else {
        savedCategory = await createCategory(requestBody);
      }

      console.log(
        isEdit ? "CATEGORY UPDATED:" : "CATEGORY CREATED:",
        savedCategory
      );

      await fetchCategories();

      setSuccessMessage(
        isEdit
          ? "Category updated successfully!"
          : "Category created successfully!"
      );

      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);

      handleCloseEdit();
    } catch (err) {
      console.error("CATEGORY SAVE ERROR:", err);
      alert(
        editingCategory.id
          ? "Category update nahi ho paayi."
          : "Category create nahi ho paayi."
      );
    }
  };

// =========================
// DELETE CATEGORY
// =========================

const handleDeleteCategory = async (categoryId) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this category?"
  );

  if (!confirmDelete) return;

  try {
    setError("");

    await deleteCategory(categoryId);

    await fetchCategories();

    setSuccessMessage(
      "Category deleted successfully!"
    );

    setTimeout(() => {
      setSuccessMessage("");
    }, 3000);

  } catch (err) {
    console.error(
      "CATEGORY DELETE ERROR:",
      err
    );

    setError(
      err?.response?.data?.message ||
        "Category delete nahi ho paayi."
    );
  }
};
  // =========================
  // TOGGLE CATEGORY STATUS
  // =========================

  const handleToggleCategoryStatus = async (categoryId) => {
    try {
      setError("");

      const updatedCategory =
        await toggleCategoryStatus(categoryId);

      setCategories((prev) =>
        prev.map((category) =>
          category.id === categoryId
            ? {
                ...updatedCategory,
                imageUrl: getCleanImageUrl(
                  updatedCategory.imageUrl
                ),
              }
            : category
        )
      );

      setSuccessMessage(
        updatedCategory.active
          ? "Category activated successfully!"
          : "Category deactivated successfully!"
      );

      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);
    } catch (err) {
      console.error("CATEGORY STATUS ERROR:", err);
      setError(
        err?.response?.data?.message ||
          "Category status change nahi ho paaya."
      );
    }
  };

  /* =========================
     LOADING
  ========================= */

  if (loading) {
    return (
      <div className="admin-categories">
        <h2>Categories</h2>
        <p>Loading category catalog...</p>
      </div>
    );
  }


  /* =========================
     ERROR
  ========================= */

  if (error) {
    return (
      <div className="admin-categories">
        <h2>{error}</h2>
      </div>
    );
  }


  return (
    <div className="admin-categories">

      {/* =========================
          SUCCESS TOAST
      ========================= */}

      {successMessage && (
        <div className="category-toast-success">
          ✓ {successMessage}
        </div>
      )}


      {/* =========================
          HEADER
      ========================= */}

      <div className="categories-header">

        <div>
          <span className="page-label">
            ADMIN DASHBOARD • CATALOGUE
          </span>

          <h1>Categories</h1>

          <p>
            Manage all food categories available on
            MummyFoods.
          </p>
        </div>


        <button
  className="add-category-btn"
  type="button"
  onClick={handleAddCategory}
>
  + Add Category
</button>

      </div>


      {/* =========================
          CATEGORIES
      ========================= */}

      {categories.length === 0 ? (

        <div className="categories-message">

          <div className="empty-icon">
            📂
          </div>

          <h2>No Categories Found</h2>

          <p>
            There are currently no food categories
            available.
          </p>

        </div>

      ) : (

        <div className="categories-grid">

          {categories.map((category) => (

            <div
              className="admin-category-card"
              key={category.id}
            >

              {/* =========================
                  IMAGE
              ========================= */}

              <div className="admin-category-image">

                <img
                  src={getCleanImageUrl(
                    category.imageUrl
                  )}
                  alt={category.name}
                  onError={(e) => {
                    console.error(
                      "IMAGE FAILED:",
                      category.imageUrl
                    );

                    e.currentTarget.onerror = null;

                    e.currentTarget.src =
                      FALLBACK_IMAGE;
                  }}
                />


                {/* STATUS */}

                <span
                  className={
                    category.active
                      ? "status-badge active"
                      : "status-badge inactive"
                  }
                >

                  <span className="status-dot"></span>

                  {category.active
                    ? "ACTIVE"
                    : "INACTIVE"}

                </span>

              </div>


              {/* =========================
                  CONTENT
              ========================= */}

              <div className="admin-category-content">

                <div className="category-card-top">

                  <h3>
                    {category.name}
                  </h3>

                  <span className="category-id-tag">
                    #{category.id}
                  </span>

                </div>


                <div className="category-meta-box">

                  <p>
                    Restaurant:{" "}

                    <strong>
                      {category.restaurantName ||
                        "N/A"}
                    </strong>
                  </p>

                </div>


                {/* ACTIONS */}

                <div className="category-actions">

                  <button
                    className="edit-btn"
                    type="button"
                    onClick={() =>
                      handleEdit(category)
                    }
                  >
                    Edit
                  </button>

                  <button
                    className="status-btn edit-btn"
                    type="button"
                    onClick={() =>
                      handleToggleCategoryStatus(category.id)
                    }
                  >
                    {category.active ? "Deactivate" : "Activate"}
                  </button>

                  <button
                    className="delete-btn"
                    type="button"
                    onClick={() =>
                      handleDeleteCategory(category.id)
                    }
                  >
                    Delete
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      )}


      {/* =========================
          EDIT MODAL
      ========================= */}

      {showEditModal &&
        editingCategory && (

          <div className="cat-modal-overlay">

            <div className="cat-modal-box">

              {/* HEADER */}

              <div className="cat-modal-header">

                <div>

                  <span className="page-label">
                    {editingCategory.id
                      ? "EDIT CATEGORY"
                      : "ADD CATEGORY"}
                  </span>

                  <h2>
                    {editingCategory.id
                      ? "Edit Category"
                      : "Add Category"}
                  </h2>

                </div>


                <button
                  type="button"
                  className="cat-modal-close-btn"
                  onClick={handleCloseEdit}
                >
                  ×
                </button>

              </div>


              {/* MODAL BODY */}

              <div className="cat-modal-grid">


                {/* IMAGE PREVIEW */}

                <div className="cat-modal-left">

                  <div className="cat-image-frame">

                    <img
                      src={getCleanImageUrl(
                        editingCategory.imageUrl
                      )}
                      alt={editingCategory.name}
                      onError={(e) => {
                        console.error(
                          "EDIT IMAGE FAILED:",
                          editingCategory.imageUrl
                        );

                        e.currentTarget.onerror = null;

                        e.currentTarget.src =
                          FALLBACK_IMAGE;
                      }}
                    />

                  </div>

                </div>


                {/* INPUTS */}

                <div className="cat-modal-right">


                  {/* NAME */}

                  <div className="cat-input-field">

                    <label>
                      Category Name
                    </label>

                    <input
                      type="text"
                      value={
                        editingCategory.name || ""
                      }
                      onChange={(e) =>
                        setEditingCategory({
                          ...editingCategory,
                          name: e.target.value,
                        })
                      }
                      placeholder="Enter category name"
                    />

                  </div>


                  {/* IMAGE URL */}

                  <div className="cat-input-field">

                    <label>
                      Image URL
                    </label>

                    <input
                      type="text"
                      value={
                        editingCategory.imageUrl ||
                        ""
                      }
                      onChange={(e) =>
                        setEditingCategory({
                          ...editingCategory,
                          imageUrl:
                            e.target.value,
                        })
                      }
                      placeholder="https://..."
                    />

                  </div>


                  {/* RESTAURANT ID */}

                  <div className="cat-input-field">
                    <label>
                      Restaurant ID
                    </label>

                    <input
                      type="number"
                      min="1"
                      value={
                        editingCategory.restaurantId || ""
                      }
                      onChange={(e) =>
                        setEditingCategory({
                          ...editingCategory,
                          restaurantId: e.target.value,
                        })
                      }
                      placeholder="Enter restaurant ID"
                    />
                  </div>


                  {/* ACTIVE */}

                  <div className="cat-checkbox-group">

                    <label className="cat-check-card">

                      <input
                        type="checkbox"
                        checked={
                          editingCategory.active ||
                          false
                        }
                        disabled
                        readOnly
                      />

                      <span>
                        Active Status
                      </span>

                    </label>

                  </div>


                  {/* FOOTER */}

                  <div className="cat-modal-footer">

                    <button
                      type="button"
                      className="cat-btn-secondary"
                      onClick={handleCloseEdit}
                    >
                      Cancel
                    </button>


                    <button
                      type="button"
                      className="cat-btn-primary"
                      onClick={handleSaveEdit}
                    >
                      {editingCategory.id
                        ? "Save Changes"
                        : "Create Category"}
                    </button>

                  </div>

                </div>

              </div>

            </div>

          </div>

        )}

    </div>
  );
}

export default AdminCategories;