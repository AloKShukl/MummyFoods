import { useEffect, useState } from "react";


const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  "http://localhost:8080/api/v1"
).replace(/\/+$/, "");

function AdminFoodItems() {
  const [foodItems, setFoodItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [editingItem, setEditingItem] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [togglingId, setTogglingId] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [appliedSearchTerm, setAppliedSearchTerm] = useState("");

  const [showAddModal, setShowAddModal] = useState(false);
const [newFoodItem, setNewFoodItem] = useState({
  name: "",
  description: "",
  price: "",
  discountPrice: "",
  imageUrl: "",
  available: true,
  veg: false,
  restaurantId: "",
  categoryId: "",
});

  useEffect(() => {
    fetchFoodItems();
  }, []);

  const fetchFoodItems = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await fetch(`${API_BASE_URL}/food-items`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "*/*",
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch food items");
      }

      const data = await response.json();
      setFoodItems(data);
    } catch (err) {
      console.error("FOOD ITEMS ERROR:", err);
      setError("Food items load nahi ho paaye.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    setEditingItem({ ...item });
    setShowEditModal(true);
  };

  const handleCloseEdit = () => {
    setEditingItem(null);
    setShowEditModal(false);
  };

  const handleSaveEdit = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_BASE_URL}/food-items/${editingItem.id}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
            Accept: "*/*",
          },
          body: JSON.stringify({
            name: editingItem.name,
            description: editingItem.description,
            price: Number(editingItem.price),
            discountPrice: Number(editingItem.discountPrice),
            imageUrl: editingItem.imageUrl,
            available: editingItem.available,
            veg: editingItem.veg,
            restaurantId: editingItem.restaurantId,
            categoryId: editingItem.categoryId,
          }),
        }
      );
      

      if (!response.ok) {
        throw new Error("Failed to update food item");
      }

      const updatedItem = await response.json();

      setFoodItems((prevItems) =>
        prevItems.map((item) =>
          item.id === updatedItem.id ? updatedItem : item
        )
      );
      setSuccessMessage("Food item updated successfully!");
      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);

      handleCloseEdit();
    } catch (err) {
      console.error("FOOD ITEM UPDATE ERROR:", err);
      alert("Food item update nahi ho paaya.");
    }
  };
  const handleDelete = async (item) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${item.name}"?`
    );
  
    if (!confirmed) {
      return;
    }
  
    try {
      setDeletingId(item.id);
  
      const token = localStorage.getItem("token");
  
      const response = await fetch(
        `${API_BASE_URL}/food-items/${item.id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "*/*",
          },
        }
      );
  
      if (!response.ok) {
        throw new Error("Failed to delete food item");
      }
  
      setFoodItems((prevItems) =>
        prevItems.filter((foodItem) => foodItem.id !== item.id)
      );
  
      setSuccessMessage("Food item deleted successfully!");
  
      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);
    } catch (err) {
      console.error("FOOD ITEM DELETE ERROR:", err);
      alert("Food item delete nahi ho paaya.");
    } finally {
      setDeletingId(null);
    }
  };
  // =========================
  // TOGGLE FOOD ITEM STATUS
  // =========================

  const handleToggleAvailability = async (item) => {
    try {
      setTogglingId(item.id);
      setError("");

      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_BASE_URL}/food-items/${item.id}/toggle-status`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "*/*",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to change food item status");
      }

      const updatedItem = await response.json();

      setFoodItems((prevItems) =>
        prevItems.map((foodItem) =>
          foodItem.id === updatedItem.id
            ? updatedItem
            : foodItem
        )
      );

      setSuccessMessage(
        updatedItem.available
          ? "Food item activated successfully!"
          : "Food item deactivated successfully!"
      );

      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);
    } catch (err) {
      console.error("FOOD ITEM STATUS ERROR:", err);
      alert("Food item status change nahi ho paaya.");
    } finally {
      setTogglingId(null);
    }
  };

  const handleAddFoodItem = async () => {
    try {
      const token = localStorage.getItem("token");
  
      const response = await fetch(
        `${API_BASE_URL}/food-items`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
            Accept: "*/*",
          },
          body: JSON.stringify({
            name: newFoodItem.name,
            description: newFoodItem.description,
            price: Number(newFoodItem.price),
            discountPrice: Number(newFoodItem.discountPrice),
            imageUrl: newFoodItem.imageUrl,
            available: newFoodItem.available,
            veg: newFoodItem.veg,
            restaurantId: Number(newFoodItem.restaurantId),
            categoryId: Number(newFoodItem.categoryId),
          }),
        }
      );
  
      if (!response.ok) {
        throw new Error("Failed to add food item");
      }
  
      const addedItem = await response.json();
  
      setFoodItems((prevItems) => [...prevItems, addedItem]);
  
      setSuccessMessage("Food item added successfully!");
  
      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);
  
      setShowAddModal(false);
  
      setNewFoodItem({
        name: "",
        description: "",
        price: "",
        discountPrice: "",
        imageUrl: "",
        available: true,
        veg: false,
        restaurantId: "",
        categoryId: "",
      });
    } catch (err) {
      console.error("FOOD ITEM ADD ERROR:", err);
      alert("Food item add nahi ho paaya.");
    }
  };

  // =========================
  // SEARCH FILTER
  // =========================

  const filteredFoodItems = foodItems.filter((item) => {
    const search = appliedSearchTerm.trim().toLowerCase();

    if (!search) {
      return true;
    }

    const name = String(item.name || "").toLowerCase();
    const restaurantName = String(item.restaurantName || "").toLowerCase();
    const categoryName = String(item.categoryName || "").toLowerCase();
    const description = String(item.description || "").toLowerCase();

    return (
      name.includes(search) ||
      restaurantName.includes(search) ||
      categoryName.includes(search) ||
      description.includes(search)
    );
  });

  if (loading) {
    return (
      <div className="mf-admin-page">
        <div className="mf-state-box">
          <h2>Loading...</h2>
          <p>Please wait while we fetch the food menu.</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mf-admin-page">
        <div className="mf-state-box error">
          <h2>Error Occurred</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mf-admin-page">
      {successMessage && (
        <div className="mf-toast-success">
          ✓ {successMessage}
        </div>
      )}

      {/* Page Header */}
      <div className="mf-page-header">
        <div>
          <span className="mf-badge-label">FOOD ITEM MANAGEMENT</span>
          <h1>Food Items</h1>
          <p>Manage all culinary listings available on MummyFoods.</p>
        </div>

        <div className="mf-header-actions">
          <div className="mf-food-search">
            <input
              type="text"
              placeholder="Search food, restaurant or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  setAppliedSearchTerm(searchTerm);
                }
              }}
            />

            <button
              type="button"
              onClick={() => setAppliedSearchTerm(searchTerm)}
            >
              🔍 Search
            </button>

            {searchTerm && (
              <button
                type="button"
                className="mf-search-clear"
                onClick={() => {
                  setSearchTerm("");
                  setAppliedSearchTerm("");
                }}
              >
                Clear
              </button>
            )}
          </div>

          <button
            type="button"
            className="mf-btn-primary"
            onClick={() => setShowAddModal(true)}
          >
            + Add Food Item
          </button>
        </div>
      </div>

      {/* Grid List */}
      {filteredFoodItems.length === 0 ? (
        <div className="mf-state-box">
          <h2>No Food Items Found</h2>
          {appliedSearchTerm ? (
            <p>
              No food item found for "{appliedSearchTerm}".
            </p>
          ) : (
            <p>
              There are currently no food items added in your backend.
            </p>
          )}
        </div>
      ) : (
        <div className="mf-food-grid">
          {filteredFoodItems.map((item) => (
            <div className="mf-card" key={item.id}>
              <div className="mf-card-img-wrap">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80";
                  }}
                />
                <span
                  className={
                    item.available
                      ? "mf-status-pill active"
                      : "mf-status-pill inactive"
                  }
                >
                  {item.available ? "ACTIVE" : "INACTIVE"}
                </span>
              </div>

              <div className="mf-card-body">
                <div className="mf-card-head">
                  <h3>{item.name}</h3>
                  <span className="mf-rating-badge">
                    ★ {item.rating || "4.5"}
                  </span>
                </div>

                <p className="mf-card-desc">{item.description}</p>

                <div className="mf-card-meta">
                  <p>
                    Restaurant: <strong>{item.restaurantName || "N/A"}</strong>
                  </p>
                  <p>
                    Category: <strong>{item.categoryName || "N/A"}</strong>
                  </p>
                </div>

                <div className="mf-card-price-row">
                  <div className="mf-price-group">
                    <span className="mf-price-current">
                      ₹{item.discountPrice}
                    </span>
                    {item.discountPrice < item.price && (
                      <span className="mf-price-old">₹{item.price}</span>
                    )}
                  </div>

                  <span
                    className={
                      item.veg ? "mf-diet-badge veg" : "mf-diet-badge nonveg"
                    }
                  >
                    {item.veg ? "🟢 Veg" : "🔴 Non-Veg"}
                  </span>
                </div>

                <div className="mf-card-actions">
                  <button
                    type="button"
                    className="mf-btn-edit"
                    onClick={() => handleEdit(item)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="mf-btn-status"
                    onClick={() => handleToggleAvailability(item)}
                    disabled={togglingId === item.id}
                  >
                    {togglingId === item.id
                      ? "Updating..."
                      : item.available
                        ? "Deactivate"
                        : "Activate"}
                  </button>

                  <button
                    type="button"
                    className="mf-btn-delete"
                    onClick={() => handleDelete(item)}
                    disabled={deletingId === item.id}
                  >
                    {deletingId === item.id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Strictly Centered Edit Modal */}
      {showEditModal && editingItem && (
        <div className="mf-overlay">
          <div className="mf-modal-box">
            
            {/* Header Across Whole Modal Width */}
            <div className="mf-modal-header">
              <div>
                <span className="mf-badge-label">EDIT FOOD ITEM</span>
                <h2>Edit Food Item</h2>
              </div>
              <button
                type="button"
                className="mf-modal-close-btn"
                onClick={handleCloseEdit}
              >
                ×
              </button>
            </div>

            {/* Split Content: 2-Columns */}
            <div className="mf-modal-grid">
              {/* Left Column: Image Preview */}
              <div className="mf-modal-left">
                <div className="mf-image-frame">
                  <img
                    src={editingItem.imageUrl}
                    alt={editingItem.name}
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80";
                    }}
                  />
                </div>
              </div>

              {/* Right Column: Form Inputs */}
              <div className="mf-modal-right">
                <div className="mf-input-field">
                  <label>Food Name</label>
                  <input
                    type="text"
                    value={editingItem.name || ""}
                    onChange={(e) =>
                      setEditingItem({
                        ...editingItem,
                        name: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="mf-input-field">
                  <label>Description</label>
                  <textarea
                    rows={3}
                    value={editingItem.description || ""}
                    onChange={(e) =>
                      setEditingItem({
                        ...editingItem,
                        description: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="mf-dual-row">
                  <div className="mf-input-field">
                    <label>Price (₹)</label>
                    <input
                      type="number"
                      value={editingItem.price || ""}
                      onChange={(e) =>
                        setEditingItem({
                          ...editingItem,
                          price: Number(e.target.value),
                        })
                      }
                    />
                  </div>

                  <div className="mf-input-field">
                    <label>Discount Price (₹)</label>
                    <input
                      type="number"
                      value={editingItem.discountPrice || ""}
                      onChange={(e) =>
                        setEditingItem({
                          ...editingItem,
                          discountPrice: Number(e.target.value),
                        })
                      }
                    />
                  </div>
                </div>

                <div className="mf-input-field">
                  <label>Image URL</label>
                  <input
                    type="text"
                    value={editingItem.imageUrl || ""}
                    onChange={(e) =>
                      setEditingItem({
                        ...editingItem,
                        imageUrl: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="mf-checkbox-group">
                  <label className="mf-check-card">
                    <input
                      type="checkbox"
                      checked={editingItem.available || false}
                      onChange={(e) =>
                        setEditingItem({
                          ...editingItem,
                          available: e.target.checked,
                        })
                      }
                    />
                    <span>Available</span>
                  </label>

                  <label className="mf-check-card">
                    <input
                      type="checkbox"
                      checked={editingItem.veg || false}
                      onChange={(e) =>
                        setEditingItem({
                          ...editingItem,
                          veg: e.target.checked,
                        })
                      }
                    />
                    <span>Pure Veg</span>
                  </label>
                </div>

                <div className="mf-modal-footer">
                  <button
                    type="button"
                    className="mf-btn-secondary"
                    onClick={handleCloseEdit}
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    className="mf-btn-primary"
                    onClick={handleSaveEdit}
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

            {/* ADD FOOD ITEM MODAL */}
            {showAddModal && (
        <div className="mf-overlay">
          <div className="mf-modal-box">

            <div className="mf-modal-header">
              <div>
                <span className="mf-badge-label">ADD FOOD ITEM</span>
                <h2>Add Food Item</h2>
              </div>

              <button
                type="button"
                className="mf-modal-close-btn"
                onClick={() => setShowAddModal(false)}
              >
                ×
              </button>
            </div>

            <div className="mf-modal-right">

              <div className="mf-input-field">
                <label>Food Name</label>
                <input
                  type="text"
                  placeholder="Enter food name"
                  value={newFoodItem.name}
                  onChange={(e) =>
                    setNewFoodItem({
                      ...newFoodItem,
                      name: e.target.value,
                    })
                  }
                />
              </div>

              <div className="mf-input-field">
                <label>Description</label>
                <textarea
                  rows={3}
                  placeholder="Enter food description"
                  value={newFoodItem.description}
                  onChange={(e) =>
                    setNewFoodItem({
                      ...newFoodItem,
                      description: e.target.value,
                    })
                  }
                />
              </div>

              <div className="mf-dual-row">

                <div className="mf-input-field">
                  <label>Price (₹)</label>
                  <input
                    type="number"
                    placeholder="Enter price"
                    value={newFoodItem.price}
                    onChange={(e) =>
                      setNewFoodItem({
                        ...newFoodItem,
                        price: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="mf-input-field">
                  <label>Discount Price (₹)</label>
                  <input
                    type="number"
                    placeholder="Enter discount price"
                    value={newFoodItem.discountPrice}
                    onChange={(e) =>
                      setNewFoodItem({
                        ...newFoodItem,
                        discountPrice: e.target.value,
                      })
                    }
                  />
                </div>

              </div>

              <div className="mf-input-field">
                <label>Image URL</label>
                <input
                  type="text"
                  placeholder="Paste food image URL"
                  value={newFoodItem.imageUrl}
                  onChange={(e) =>
                    setNewFoodItem({
                      ...newFoodItem,
                      imageUrl: e.target.value,
                    })
                  }
                />
              </div>

              <div className="mf-dual-row">

                <div className="mf-input-field">
                  <label>Restaurant ID</label>
                  <input
                    type="number"
                    placeholder="Restaurant ID"
                    value={newFoodItem.restaurantId}
                    onChange={(e) => {
                      console.log("RESTAURANT ID ENTERED:", e.target.value);
                    
                      setNewFoodItem({
                        ...newFoodItem,
                        restaurantId: Number(e.target.value),
                      });
                    }}
                  />
                </div>

                <div className="mf-input-field">
                  <label>Category ID</label>
                  <input
                    type="number"
                    placeholder="Category ID"
                    value={newFoodItem.categoryId}
                    onChange={(e) =>
                      setNewFoodItem({
                        ...newFoodItem,
                        categoryId: e.target.value,
                      })
                    }
                  />
                </div>

              </div>

              <div className="mf-checkbox-group">

                <label className="mf-check-card">
                  <input
                    type="checkbox"
                    checked={newFoodItem.available}
                    onChange={(e) =>
                      setNewFoodItem({
                        ...newFoodItem,
                        available: e.target.checked,
                      })
                    }
                  />
                  <span>Available</span>
                </label>

                <label className="mf-check-card">
                  <input
                    type="checkbox"
                    checked={newFoodItem.veg}
                    onChange={(e) =>
                      setNewFoodItem({
                        ...newFoodItem,
                        veg: e.target.checked,
                      })
                    }
                  />
                  <span>Pure Veg</span>
                </label>

              </div>

              <div className="mf-modal-footer">

                <button
                  type="button"
                  className="mf-btn-secondary"
                  onClick={() => setShowAddModal(false)}
                >
                  Cancel
                </button>

                <button
                  type="button"
                  className="mf-btn-primary"
                  onClick={handleAddFoodItem}
                >
                  Add Food Item
                </button>

              </div>

            </div>
          </div>
        </div>
      )}

      {/* Scoped CSS block to prevent layout displacement */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        .mf-admin-page {
          width: 100%;
          font-family: 'Plus Jakarta Sans', sans-serif;
          color: #0f172a;
          box-sizing: border-box;
        }

        .mf-page-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 28px;
          background: #ffffff;
          padding: 24px 28px;
          border-radius: 16px;
          border: 1px solid #f1f5f9;
        }

        .mf-badge-label {
          color: #ff5200;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1px;
          display: block;
          margin-bottom: 6px;
        }

        .mf-page-header h1 {
          margin: 0;
          font-size: 32px;
          font-weight: 800;
        }

        .mf-page-header p {
          margin: 6px 0 0;
          color: #64748b;
          font-size: 14.5px;
        }

        .mf-btn-primary {
          background: #ff5200;
          color: #ffffff;
          border: none;
          border-radius: 10px;
          padding: 12px 22px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.2s;
        }

        .mf-btn-primary:hover {
          background: #e04800;
        }

        .mf-header-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .mf-food-search {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .mf-food-search input {
          width: 280px;
          height: 42px;
          box-sizing: border-box;
          border: 1px solid #cbd5e1;
          border-radius: 10px;
          padding: 0 12px;
          font-family: inherit;
          font-size: 13px;
          outline: none;
          background: #ffffff;
        }

        .mf-food-search input:focus {
          border-color: #ff5200;
        }

        .mf-food-search button {
          height: 42px;
          border: none;
          border-radius: 10px;
          padding: 0 14px;
          background: #ff5200;
          color: #ffffff;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
        }

        .mf-food-search .mf-search-clear {
          background: #f1f5f9;
          color: #475569;
        }

        .mf-food-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
        }

        .mf-card {
          background: #ffffff;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid #f1f5f9;
          display: flex;
          flex-direction: column;
        }

        .mf-card-img-wrap {
          position: relative;
          height: 200px;
          background: #f8fafc;
        }

        .mf-card-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .mf-status-pill {
          position: absolute;
          top: 12px;
          right: 12px;
          padding: 5px 12px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 800;
        }

        .mf-status-pill.active {
          background: #ecfdf5;
          color: #047857;
        }

        .mf-status-pill.inactive {
          background: #fef2f2;
          color: #b91c1c;
        }

        .mf-card-body {
          padding: 20px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .mf-card-head {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
        }

        .mf-card-head h3 {
          margin: 0;
          font-size: 18px;
          font-weight: 700;
        }

        .mf-rating-badge {
          font-size: 12px;
          font-weight: 700;
          background: #fffbe6;
          color: #d97706;
          padding: 4px 8px;
          border-radius: 6px;
        }

        .mf-card-desc {
          color: #64748b;
          font-size: 13px;
          line-height: 1.5;
          margin: 10px 0 16px;
          height: 38px;
          overflow: hidden;
        }

        .mf-card-meta {
          background: #f8fafc;
          padding: 10px;
          border-radius: 8px;
          font-size: 12px;
          color: #64748b;
          margin-top: auto;
        }

        .mf-card-meta p { margin: 3px 0; }
        .mf-card-meta strong { color: #0f172a; }

        .mf-card-price-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 16px;
          padding-top: 14px;
          border-top: 1px dashed #e2e8f0;
        }

        .mf-price-current {
          font-size: 20px;
          font-weight: 800;
        }

        .mf-price-old {
          margin-left: 6px;
          color: #94a3b8;
          font-size: 13px;
          text-decoration: line-through;
        }

        .mf-diet-badge {
          padding: 4px 10px;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 700;
        }

        .mf-diet-badge.veg { background: #f0fdf4; color: #166534; }
        .mf-diet-badge.nonveg { background: #fef2f2; color: #991b1b; }

        .mf-card-actions {
          display: flex;
          gap: 10px;
          margin-top: 16px;
        }

        .mf-btn-edit, .mf-btn-delete {
          flex: 1;
          padding: 9px;
          border-radius: 8px;
          font-weight: 700;
          font-size: 13px;
          cursor: pointer;
        }

        .mf-btn-edit {
          background: #fff5f0;
          border: 1px solid #ffd8c7;
          color: #ff5200;
        }

        .mf-btn-delete {
          background: #ffffff;
          border: 1px solid #f1f5f9;
          color: #64748b;
        }

        .mf-btn-status {
          flex: 1;
          padding: 9px;
          border-radius: 8px;
          border: 1px solid #ffcc80;
          background: #fff7ed;
          color: #c2410c;
          font-weight: 700;
          font-size: 13px;
          cursor: pointer;
        }

        .mf-btn-status:hover {
          background: #ffedd5;
        }

        .mf-btn-status:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        /* STRICT CENTERING OVERLAY */
        .mf-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(15, 23, 42, 0.65);
          backdrop-filter: blur(5px);
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          z-index: 99999;
          padding: 20px;
          box-sizing: border-box;
        }

        .mf-modal-box {
          width: 820px;
          max-width: 95vw;
          max-height: 90vh;
          overflow-y: auto;
          background: #ffffff;
          border-radius: 20px;
          box-shadow: 0 25px 60px rgba(0, 0, 0, 0.35);
          padding: 28px;
          box-sizing: border-box;
          margin: 0 auto;
        }

        .mf-modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 16px;
          margin-bottom: 20px;
          border-bottom: 1px solid #f1f5f9;
          width: 100%;
        }

        .mf-modal-header h2 {
          margin: 2px 0 0;
          font-size: 22px;
          font-weight: 800;
        }

        .mf-modal-close-btn {
          width: 36px;
          height: 36px;
          border: none;
          border-radius: 50%;
          background: #f1f5f9;
          color: #64748b;
          font-size: 20px;
          cursor: pointer;
        }

        .mf-modal-grid {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 24px;
          width: 100%;
          box-sizing: border-box;
        }

        .mf-image-frame {
          width: 100%;
          height: 260px;
          border-radius: 12px;
          overflow: hidden;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
        }

        .mf-image-frame img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .mf-modal-right {
          display: flex;
          flex-direction: column;
          gap: 12px;
          width: 100%;
          box-sizing: border-box;
        }

        .mf-input-field {
          display: flex;
          flex-direction: column;
          gap: 5px;
          width: 100%;
        }

        .mf-input-field label {
          font-size: 13px;
          font-weight: 700;
          color: #334155;
        }

        .mf-input-field input, .mf-input-field textarea {
          width: 100%;
          box-sizing: border-box;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          padding: 9px 12px;
          font-size: 14px;
          outline: none;
          background: #f8fafc;
          font-family: inherit;
        }

        .mf-dual-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          width: 100%;
        }

        .mf-checkbox-group {
          display: flex;
          gap: 12px;
          width: 100%;
        }

        .mf-check-card {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 9px 12px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
        }

        .mf-modal-footer {
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          margin-top: 8px;
          padding-top: 12px;
          border-top: 1px solid #f1f5f9;
        }

        .mf-btn-secondary {
          background: #ffffff;
          border: 1px solid #cbd5e1;
          color: #475569;
          padding: 10px 18px;
          border-radius: 8px;
          font-size: 13.5px;
          font-weight: 700;
          cursor: pointer;
        }

        .mf-toast-success {
          position: fixed;
          top: 24px;
          right: 24px;
          z-index: 10000;
          background: #059669;
          color: #ffffff;
          padding: 12px 20px;
          border-radius: 10px;
          font-weight: 700;
        }

        .mf-state-box {
          background: #ffffff;
          padding: 50px;
          border-radius: 16px;
          text-align: center;
        }

        @media (max-width: 900px) {
          .mf-food-grid { grid-template-columns: repeat(2, 1fr); }
          .mf-modal-grid { grid-template-columns: 1fr; }

          .mf-page-header {
            flex-direction: column;
            align-items: stretch;
            gap: 16px;
          }

          .mf-header-actions {
            flex-direction: column;
            align-items: stretch;
          }

          .mf-food-search {
            width: 100%;
          }

          .mf-food-search input {
            flex: 1;
            width: auto;
          }
        }

        @media (max-width: 600px) {
          .mf-food-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}

export default AdminFoodItems;