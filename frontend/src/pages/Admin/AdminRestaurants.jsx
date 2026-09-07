import { useEffect, useState } from "react";

import {
  createRestaurant,
  deleteRestaurant,
  getAllRestaurants,
  updateRestaurant,
  toggleRestaurantStatus,
} from "../../services/restaurantService";

function AdminRestaurants() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // =========================
  // MODAL STATES
  // =========================

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  // =========================
  // ADD FORM
  // =========================

  const emptyRestaurant = {
    name: "",
    ownerName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    imageUrl: "",
  };

  const [newRestaurant, setNewRestaurant] = useState(emptyRestaurant);

  // =========================
  // EDIT FORM
  // =========================

  const [editingRestaurant, setEditingRestaurant] =
    useState({
      id: null,
      ...emptyRestaurant,
    });

  // =========================
  // FETCH RESTAURANTS
  // =========================

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllRestaurants();

      setRestaurants(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Restaurant Fetch Error:", err);

      setError(
        err?.response?.data?.message ||
          "Restaurants load nahi ho pa rahe hain."
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // RESET ADD FORM
  // =========================

  const resetAddForm = () => {
    setNewRestaurant({
      ...emptyRestaurant,
    });
  };

  // =========================
  // ADD RESTAURANT
  // =========================

  const handleAddRestaurant = async (e) => {
    e.preventDefault();

    try {
      setError("");

      const restaurantData = {
        name: newRestaurant.name,
        ownerName: newRestaurant.ownerName,
        email: newRestaurant.email,
        phone: newRestaurant.phone,
        address: newRestaurant.address,
        city: newRestaurant.city,
        state: newRestaurant.state,
        pincode: newRestaurant.pincode,
        imageUrl: newRestaurant.imageUrl,
      };

      const createdRestaurant =
        await createRestaurant(restaurantData);

      setRestaurants((prev) => [
        ...prev,
        createdRestaurant,
      ]);

      setSuccessMessage(
        "Restaurant added successfully!"
      );

      setShowAddModal(false);
      resetAddForm();

      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);
    } catch (err) {
      console.error("Add Restaurant Error:", err);

      setError(
        err?.response?.data?.message ||
          "Restaurant add karne me error aayi."
      );
    }
  };

  // =========================
  // OPEN EDIT MODAL
  // =========================

  const handleEditClick = (restaurant) => {
    setEditingRestaurant({
      id: restaurant.id,
      name: restaurant.name || "",
      ownerName: restaurant.ownerName || "",
      email: restaurant.email || "",
      phone: restaurant.phone || "",
      address: restaurant.address || "",
      city: restaurant.city || "",
      state: restaurant.state || "",
      pincode: restaurant.pincode || "",
      imageUrl: restaurant.imageUrl || "",
    });

    setShowEditModal(true);
  };

  // =========================
  // UPDATE RESTAURANT
  // =========================

  const handleUpdateRestaurant = async (e) => {
    e.preventDefault();

    try {
      setError("");

      const restaurantData = {
        name: editingRestaurant.name,
        ownerName: editingRestaurant.ownerName,
        email: editingRestaurant.email,
        phone: editingRestaurant.phone,
        address: editingRestaurant.address,
        city: editingRestaurant.city,
        state: editingRestaurant.state,
        pincode: editingRestaurant.pincode,
        imageUrl: editingRestaurant.imageUrl,
      };

      const updatedRestaurant =
        await updateRestaurant(
          editingRestaurant.id,
          restaurantData
        );

      setRestaurants((prev) =>
        prev.map((restaurant) =>
          restaurant.id === editingRestaurant.id
            ? updatedRestaurant
            : restaurant
        )
      );

      setSuccessMessage(
        "Restaurant updated successfully!"
      );

      setShowEditModal(false);

      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);
    } catch (err) {
      console.error(
        "Update Restaurant Error:",
        err
      );

      setError(
        err?.response?.data?.message ||
          "Restaurant update karne mein error aayi."
      );
    }
  };

  // =========================
// DELETE RESTAURANT
// =========================

const handleDeleteRestaurant = async (restaurantId) => {
  try {
    setError("");

    await deleteRestaurant(restaurantId);

    setRestaurants((prev) =>
      prev.filter((restaurant) => restaurant.id !== restaurantId)
    );

    setSuccessMessage("Restaurant deleted successfully!");

    setTimeout(() => {
      setSuccessMessage("");
    }, 3000);

  } catch (err) {
    console.error("Delete Restaurant Error:", err);

    setError(
      err.response?.data?.message ||
      "Restaurant delete karne me error aayi."
    );
  }
};
// =========================
// TOGGLE RESTAURANT STATUS
// =========================

const handleToggleRestaurantStatus = async (restaurantId) => {
  try {
    setError("");

    const updatedRestaurant =
      await toggleRestaurantStatus(restaurantId);

    setRestaurants((prev) =>
      prev.map((restaurant) =>
        restaurant.id === restaurantId
          ? updatedRestaurant
          : restaurant
      )
    );

    setSuccessMessage(
      updatedRestaurant.active
        ? "Restaurant activated successfully!"
        : "Restaurant deactivated successfully!"
    );

    setTimeout(() => {
      setSuccessMessage("");
    }, 3000);

  } catch (err) {
    console.error(
      "Toggle Restaurant Status Error:",
      err
    );

    setError(
      err?.response?.data?.message ||
        "Restaurant status change karne me error aayi."
    );
  }
};
  // =========================
  // SEARCH
  // =========================

  const filteredRestaurants =
    restaurants.filter((res) => {
      const search =
        searchTerm.toLowerCase();

      return (
        res.name
          ?.toLowerCase()
          .includes(search) ||
        res.ownerName
          ?.toLowerCase()
          .includes(search) ||
        res.email
          ?.toLowerCase()
          .includes(search) ||
        res.city
          ?.toLowerCase()
          .includes(search) ||
        res.state
          ?.toLowerCase()
          .includes(search) ||
        res.address
          ?.toLowerCase()
          .includes(search)
      );
    });

  // =========================
  // LOADING
  // =========================

  if (loading) {
    return (
      <div className="admin-restaurants">
        <div className="res-message">
          <h2>Restaurants</h2>
          <p>Loading restaurants...</p>
        </div>
      </div>
    );
  }

  // =========================
  // MAIN UI
  // =========================

  return (
    <div className="admin-restaurants">

      {/* SUCCESS */}
      {successMessage && (
        <div className="res-toast-success">
          ✓ {successMessage}
        </div>
      )}

      {/* ERROR */}
      {error && (
        <div className="res-error-message">
          <span>{error}</span>

          <button
            type="button"
            onClick={() => setError("")}
          >
            ×
          </button>
        </div>
      )}

      {/* HEADER */}
      <div className="restaurants-header">
        <div>
          <span className="page-label">
            ADMIN DASHBOARD • PARTNERS
          </span>

          <h1>
            Restaurants ({restaurants.length})
          </h1>

          <p>
            Manage all registered restaurant
            partners and cloud kitchens.
          </p>
        </div>

        <button
          className="add-restaurant-btn"
          type="button"
          onClick={() => {
            resetAddForm();
            setShowAddModal(true);
          }}
        >
          + Add Restaurant
        </button>
      </div>

      {/* SEARCH */}
      <div className="restaurants-search-row">
        <input
          type="text"
          placeholder="Search restaurants by name, owner, city..."
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(e.target.value)
          }
        />
      </div>

      {/* RESTAURANT GRID */}
      {filteredRestaurants.length === 0 ? (
        <div className="res-message">
          <div className="empty-icon">
            🏪
          </div>

          <h2>No Restaurants Found</h2>

          <p>
            {restaurants.length === 0
              ? "Abhi koi restaurant registered nahi hai."
              : "There are no restaurants matching your search."}
          </p>
        </div>
      ) : (
        <div className="restaurants-grid">

          {filteredRestaurants.map((res) => (
            <div
              className="admin-res-card"
              key={res.id}
            >

              {/* IMAGE */}
              <div className="admin-res-image">

                <img
                  src={
                    res.imageUrl ||
                    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500&q=80"
                  }
                  alt={res.name}
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500&q=80";
                  }}
                />

                <span
                  className={
                    res.active
                      ? "status-badge active"
                      : "status-badge inactive"
                  }
                >
                  <span className="status-dot"></span>

                  {res.active
                    ? "ACTIVE"
                    : "INACTIVE"}
                </span>
              </div>

              {/* CONTENT */}
              <div className="admin-res-content">

                <div className="res-card-top">

                  <h3>{res.name}</h3>

                  <span className="res-id-tag">
                    #{res.id}
                  </span>

                </div>

                <p className="res-cuisine-text">
                  Owner:{" "}
                  {res.ownerName ||
                    "Not available"}
                </p>

                <div className="res-meta-box">

                  <p>
                    📍{" "}
                    {res.address
                      ? `${res.address}, ${
                          res.city || ""
                        }`
                      : res.city ||
                        "Address not available"}
                  </p>

                  <p>
                    📞{" "}
                    {res.phone ||
                      "Phone not available"}
                  </p>

                  <p>
                    ✉️{" "}
                    {res.email ||
                      "Email not available"}
                  </p>

                </div>

                {/* ACTIONS */}
                <div className="res-actions">

<button
  className="edit-btn"
  type="button"
  onClick={() =>
    handleEditClick(res)
  }
>
  Edit
</button>

<button
  className="status-btn"
  type="button"
  onClick={() =>
    handleToggleRestaurantStatus(res.id)
  }
>
  {res.active ? "Deactivate" : "Activate"}
</button>

<button
  className="delete-btn"
  type="button"
  onClick={() =>
    handleDeleteRestaurant(res.id)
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

      {/* ================================================= */}
      {/* ADD RESTAURANT MODAL */}
      {/* ================================================= */}

      {showAddModal && (
        <div className="res-modal-overlay">

          <div className="res-modal-box">

            <div className="res-modal-header">

              <div>
                <span className="page-label">
                  NEW PARTNER
                </span>

                <h2>Add Restaurant</h2>
              </div>

              <button
                type="button"
                className="res-modal-close-btn"
                onClick={() =>
                  setShowAddModal(false)
                }
              >
                ×
              </button>

            </div>

            <form
              onSubmit={handleAddRestaurant}
              className="res-modal-form"
            >

              <div className="form-grid">

                {/* NAME */}
                <div className="res-input-field">
                  <label>
                    Restaurant Name
                  </label>

                  <input
                    type="text"
                    required
                    value={newRestaurant.name}
                    onChange={(e) =>
                      setNewRestaurant({
                        ...newRestaurant,
                        name: e.target.value,
                      })
                    }
                    placeholder="e.g. Mummy's Kitchen"
                  />
                </div>

                {/* OWNER */}
                <div className="res-input-field">
                  <label>
                    Owner Name
                  </label>

                  <input
                    type="text"
                    required
                    value={
                      newRestaurant.ownerName
                    }
                    onChange={(e) =>
                      setNewRestaurant({
                        ...newRestaurant,
                        ownerName:
                          e.target.value,
                      })
                    }
                    placeholder="Restaurant owner name"
                  />
                </div>

                {/* EMAIL */}
                <div className="res-input-field">
                  <label>Email</label>

                  <input
                    type="email"
                    required
                    value={newRestaurant.email}
                    onChange={(e) =>
                      setNewRestaurant({
                        ...newRestaurant,
                        email:
                          e.target.value,
                      })
                    }
                    placeholder="restaurant@example.com"
                  />
                </div>

                {/* PHONE */}
                <div className="res-input-field">
                  <label>Phone</label>

                  <input
                    type="text"
                    required
                    value={newRestaurant.phone}
                    onChange={(e) =>
                      setNewRestaurant({
                        ...newRestaurant,
                        phone:
                          e.target.value,
                      })
                    }
                    placeholder="9876543210"
                  />
                </div>

                {/* ADDRESS */}
                <div className="res-input-field full-width">
                  <label>Address</label>

                  <input
                    type="text"
                    required
                    value={newRestaurant.address}
                    onChange={(e) =>
                      setNewRestaurant({
                        ...newRestaurant,
                        address:
                          e.target.value,
                      })
                    }
                    placeholder="Restaurant full address"
                  />
                </div>

                {/* CITY */}
                <div className="res-input-field">
                  <label>City</label>

                  <input
                    type="text"
                    required
                    value={newRestaurant.city}
                    onChange={(e) =>
                      setNewRestaurant({
                        ...newRestaurant,
                        city:
                          e.target.value,
                      })
                    }
                    placeholder="Noida"
                  />
                </div>

                {/* STATE */}
                <div className="res-input-field">
                  <label>State</label>

                  <input
                    type="text"
                    required
                    value={newRestaurant.state}
                    onChange={(e) =>
                      setNewRestaurant({
                        ...newRestaurant,
                        state:
                          e.target.value,
                      })
                    }
                    placeholder="Uttar Pradesh"
                  />
                </div>

                {/* PINCODE */}
                <div className="res-input-field">
                  <label>Pincode</label>

                  <input
                    type="text"
                    required
                    value={newRestaurant.pincode}
                    onChange={(e) =>
                      setNewRestaurant({
                        ...newRestaurant,
                        pincode:
                          e.target.value,
                      })
                    }
                    placeholder="201301"
                  />
                </div>

                {/* IMAGE */}
                <div className="res-input-field">
                  <label>Image URL</label>

                  <input
                    type="text"
                    value={newRestaurant.imageUrl}
                    onChange={(e) =>
                      setNewRestaurant({
                        ...newRestaurant,
                        imageUrl:
                          e.target.value,
                      })
                    }
                    placeholder="https://images.unsplash.com/..."
                  />
                </div>

              </div>

              <div className="res-modal-footer">

                <button
                  type="button"
                  className="res-btn-secondary"
                  onClick={() =>
                    setShowAddModal(false)
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="res-btn-primary"
                >
                  Save Restaurant
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* ================================================= */}
      {/* EDIT RESTAURANT MODAL */}
      {/* ================================================= */}

      {showEditModal && (
        <div className="res-modal-overlay">

          <div className="res-modal-box">

            <div className="res-modal-header">

              <div>
                <span className="page-label">
                  EDIT PARTNER
                </span>

                <h2>Edit Restaurant</h2>
              </div>

              <button
                type="button"
                className="res-modal-close-btn"
                onClick={() =>
                  setShowEditModal(false)
                }
              >
                ×
              </button>

            </div>

            <form
              onSubmit={handleUpdateRestaurant}
              className="res-modal-form"
            >

              <div className="form-grid">

                {/* NAME */}
                <div className="res-input-field">
                  <label>
                    Restaurant Name
                  </label>

                  <input
                    type="text"
                    required
                    value={
                      editingRestaurant.name
                    }
                    onChange={(e) =>
                      setEditingRestaurant({
                        ...editingRestaurant,
                        name:
                          e.target.value,
                      })
                    }
                  />
                </div>

                {/* OWNER */}
                <div className="res-input-field">
                  <label>
                    Owner Name
                  </label>

                  <input
                    type="text"
                    required
                    value={
                      editingRestaurant.ownerName
                    }
                    onChange={(e) =>
                      setEditingRestaurant({
                        ...editingRestaurant,
                        ownerName:
                          e.target.value,
                      })
                    }
                  />
                </div>

                {/* EMAIL */}
                <div className="res-input-field">
                  <label>Email</label>

                  <input
                    type="email"
                    required
                    value={
                      editingRestaurant.email
                    }
                    onChange={(e) =>
                      setEditingRestaurant({
                        ...editingRestaurant,
                        email:
                          e.target.value,
                      })
                    }
                  />
                </div>

                {/* PHONE */}
                <div className="res-input-field">
                  <label>Phone</label>

                  <input
                    type="text"
                    required
                    value={
                      editingRestaurant.phone
                    }
                    onChange={(e) =>
                      setEditingRestaurant({
                        ...editingRestaurant,
                        phone:
                          e.target.value,
                      })
                    }
                  />
                </div>

                {/* ADDRESS */}
                <div className="res-input-field full-width">
                  <label>Address</label>

                  <input
                    type="text"
                    required
                    value={
                      editingRestaurant.address
                    }
                    onChange={(e) =>
                      setEditingRestaurant({
                        ...editingRestaurant,
                        address:
                          e.target.value,
                      })
                    }
                  />
                </div>

                {/* CITY */}
                <div className="res-input-field">
                  <label>City</label>

                  <input
                    type="text"
                    required
                    value={
                      editingRestaurant.city
                    }
                    onChange={(e) =>
                      setEditingRestaurant({
                        ...editingRestaurant,
                        city:
                          e.target.value,
                      })
                    }
                  />
                </div>

                {/* STATE */}
                <div className="res-input-field">
                  <label>State</label>

                  <input
                    type="text"
                    required
                    value={
                      editingRestaurant.state
                    }
                    onChange={(e) =>
                      setEditingRestaurant({
                        ...editingRestaurant,
                        state:
                          e.target.value,
                      })
                    }
                  />
                </div>

                {/* PINCODE */}
                <div className="res-input-field">
                  <label>Pincode</label>

                  <input
                    type="text"
                    required
                    value={
                      editingRestaurant.pincode
                    }
                    onChange={(e) =>
                      setEditingRestaurant({
                        ...editingRestaurant,
                        pincode:
                          e.target.value,
                      })
                    }
                  />
                </div>

                {/* IMAGE */}
                <div className="res-input-field">
                  <label>Image URL</label>

                  <input
                    type="text"
                    value={
                      editingRestaurant.imageUrl
                    }
                    onChange={(e) =>
                      setEditingRestaurant({
                        ...editingRestaurant,
                        imageUrl:
                          e.target.value,
                      })
                    }
                  />
                </div>

              </div>

              <div className="res-modal-footer">

                <button
                  type="button"
                  className="res-btn-secondary"
                  onClick={() =>
                    setShowEditModal(false)
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="res-btn-primary"
                >
                  Update Restaurant
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* ================================================= */}
      {/* STYLES */}
      {/* ================================================= */}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        .admin-restaurants {
          width: 100%;
          max-width: 1400px;
          margin: 0 auto;
          padding: 32px 24px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          color: #111827;
          background-color: #fafafa;
          min-height: 100vh;
          box-sizing: border-box;
        }

        .restaurants-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 24px;
          background: #ffffff;
          padding: 28px 32px;
          border-radius: 16px;
          border: 1px solid #f3f4f6;
          box-shadow: 0 1px 3px rgba(0,0,0,0.05);
        }

        .page-label {
          display: inline-block;
          color: #ff5200;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          margin-bottom: 6px;
        }

        .restaurants-header h1 {
          margin: 0;
          font-size: 32px;
          font-weight: 800;
          color: #0f172a;
        }

        .restaurants-header p {
          margin: 6px 0 0;
          color: #64748b;
          font-size: 15px;
        }

        .add-restaurant-btn {
          background: #ff5200;
          color: #ffffff;
          border: none;
          border-radius: 10px;
          padding: 12px 22px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 4px 14px rgba(255,82,0,0.28);
        }

        .add-restaurant-btn:hover {
          background: #e04800;
        }

        .restaurants-search-row {
          margin-bottom: 28px;
        }

        .restaurants-search-row input {
          width: 100%;
          max-width: 500px;
          box-sizing: border-box;
          padding: 12px 18px;
          border-radius: 10px;
          border: 1px solid #cbd5e1;
          background: #ffffff;
          font-size: 14.5px;
          outline: none;
        }

        .restaurants-search-row input:focus {
          border-color: #ff5200;
          box-shadow: 0 0 0 3px rgba(255,82,0,0.1);
        }

        .restaurants-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 28px;
        }

        .admin-res-card {
          background: #ffffff;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid #eef2f6;
          box-shadow: 0 4px 20px rgba(0,0,0,0.03);
          display: flex;
          flex-direction: column;
          transition: all 0.25s ease;
        }

        .admin-res-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 30px rgba(0,0,0,0.08);
        }

        .admin-res-image {
          position: relative;
          height: 190px;
          background: #f1f5f9;
        }

        .admin-res-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .status-badge {
          position: absolute;
          top: 14px;
          right: 14px;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 800;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
        }

        .status-badge.active {
          background: rgba(236,253,245,0.95);
          color: #047857;
          border: 1px solid #a7f3d0;
        }

        .status-badge.active .status-dot {
          background-color: #10b981;
        }

        .status-badge.inactive {
          background: rgba(254,242,242,0.95);
          color: #b91c1c;
          border: 1px solid #fecaca;
        }

        .status-badge.inactive .status-dot {
          background-color: #ef4444;
        }

        .admin-res-content {
          padding: 20px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .res-card-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 10px;
          margin-bottom: 4px;
        }

        .admin-res-content h3 {
          margin: 0;
          font-size: 18px;
          font-weight: 700;
          color: #1e293b;
        }

        .res-id-tag {
          flex-shrink: 0;
          font-size: 11.5px;
          font-weight: 700;
          color: #64748b;
          background: #f1f5f9;
          padding: 3px 8px;
          border-radius: 6px;
        }

        .res-cuisine-text {
          margin: 0 0 14px;
          font-size: 13.5px;
          color: #64748b;
        }

        .res-meta-box {
          background: #f8fafc;
          border-radius: 8px;
          padding: 10px 12px;
          margin-top: auto;
          margin-bottom: 16px;
        }

        .res-meta-box p {
          margin: 0 0 6px;
          color: #334155;
          font-size: 12.5px;
          font-weight: 600;
          word-break: break-word;
        }

        .res-meta-box p:last-child {
          margin-bottom: 0;
        }

        .res-actions {
          display: flex;
          gap: 10px;
        }

        .res-actions button {
          flex: 1;
          padding: 9px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
        }
        
        .status-btn {
          background: #fff3e0;
          color: #e65100;
          border: 1px solid #ffcc80;
        }
        
        .status-btn:hover {
          background: #ffe0b2;
        }
        
        .edit-btn {
          background: #fff5f0;
          border: 1px solid #ffd8c7;
          color: #ff5200;
        }

        .edit-btn:hover {
          background: #ffede4;
        }

        .delete-btn {
          background: #ffffff;
          border: 1px solid #f1f5f9;
          color: #64748b;
        }

        .delete-btn:hover {
          background: #fef2f2;
          color: #dc2626;
          border-color: #fecaca;
        }

        .res-error-message {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          background: #fef2f2;
          color: #b91c1c;
          border: 1px solid #fecaca;
          padding: 12px 16px;
          border-radius: 10px;
          margin-bottom: 20px;
          font-size: 14px;
          font-weight: 600;
        }

        .res-error-message button {
          border: none;
          background: transparent;
          color: #b91c1c;
          font-size: 20px;
          cursor: pointer;
        }

        .res-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(15,23,42,0.65);
          backdrop-filter: blur(5px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 99999;
          padding: 20px;
          overflow-y: auto;
        }

        .res-modal-box {
          width: 650px;
          max-width: 95vw;
          max-height: 90vh;
          overflow-y: auto;
          background: #ffffff;
          border-radius: 20px;
          box-shadow: 0 25px 60px rgba(0,0,0,0.35);
          padding: 28px;
        }

        .res-modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 16px;
          margin-bottom: 20px;
          border-bottom: 1px solid #f1f5f9;
        }

        .res-modal-header h2 {
          margin: 2px 0 0;
          font-size: 20px;
          font-weight: 800;
        }

        .res-modal-close-btn {
          width: 34px;
          height: 34px;
          border: none;
          border-radius: 50%;
          background: #f1f5f9;
          color: #64748b;
          font-size: 18px;
          cursor: pointer;
        }

        .res-modal-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .form-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }

        .full-width {
          grid-column: 1 / -1;
        }

        .res-input-field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .res-input-field label {
          font-size: 13px;
          font-weight: 700;
          color: #334155;
        }

        .res-input-field input {
          width: 100%;
          box-sizing: border-box;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          padding: 10px 12px;
          font-size: 14px;
          outline: none;
          background: #f8fafc;
        }

        .res-input-field input:focus {
          border-color: #ff5200;
          background: #ffffff;
          box-shadow: 0 0 0 3px rgba(255,82,0,0.08);
        }

        .res-modal-footer {
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          margin-top: 10px;
          padding-top: 16px;
          border-top: 1px solid #f1f5f9;
        }

        .res-btn-secondary {
          background: #ffffff;
          border: 1px solid #cbd5e1;
          color: #475569;
          padding: 10px 18px;
          border-radius: 8px;
          font-weight: 700;
          cursor: pointer;
        }

        .res-btn-primary {
          background: #ff5200;
          border: none;
          color: #ffffff;
          padding: 10px 18px;
          border-radius: 8px;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(255,82,0,0.25);
        }

        .res-btn-primary:hover {
          background: #e04800;
        }

        .res-toast-success {
          position: fixed;
          top: 24px;
          right: 24px;
          z-index: 100000;
          background: #059669;
          color: #ffffff;
          padding: 12px 20px;
          border-radius: 10px;
          font-weight: 700;
          box-shadow: 0 8px 25px rgba(5,150,105,0.25);
        }

        .res-message {
          text-align: center;
          padding: 60px 20px;
          background: #ffffff;
          border-radius: 16px;
          border: 1px solid #eef2f6;
        }

        .empty-icon {
          font-size: 48px;
          margin-bottom: 10px;
        }

        @media (max-width: 1100px) {
          .restaurants-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 768px) {
          .restaurants-grid {
            grid-template-columns: 1fr;
          }

          .restaurants-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
          }

          .form-grid {
            grid-template-columns: 1fr;
          }

          .full-width {
            grid-column: auto;
          }

          .res-modal-box {
            padding: 20px;
          }
        }
      `}</style>
    </div>
  );
}

export default AdminRestaurants;