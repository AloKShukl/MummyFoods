import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import {
    getAddresses,
    addAddress,
    updateAddress,
    deleteAddress,
  } from "../../services/addressService";
import "./Address.css";

function Address() {

  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);

  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    fullName: "",
    mobileNumber: "",
    addressLine: "",
    city: "",
    state: "",
    pincode: "",
  });

  useEffect(() => {
    loadAddresses();
  }, []);

  // ================= Load Addresses =================

  const loadAddresses = async () => {
    try {

      const data = await getAddresses();

      setAddresses(data);

    } catch (error) {

      console.log(error);

      Swal.fire({
        icon: "error",
        title: "Failed",
        text: "Unable to load addresses",
      });

    } finally {

      setLoading(false);

    }
  };

  // ================= Handle Input =================

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ================= Edit Address =================

  const handleEdit = (address) => {

    setEditingId(address.id);

    setFormData({
      fullName: address.fullName,
      mobileNumber: address.mobileNumber,
      addressLine: address.addressLine,
      city: address.city,
      state: address.state,
      pincode: address.pincode,
    });

    setShowForm(true);
    window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
  };

  // ================= Save / Update =================

  const handleAddAddress = async () => {

    if (!formData.fullName.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Full Name Required",
      });
      return;
    }

    if (!/^[6-9]\d{9}$/.test(formData.mobileNumber)) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Mobile Number",
      });
      return;
    }

    if (!formData.addressLine.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Address Required",
      });
      return;
    }

    if (!formData.city.trim()) {
      Swal.fire({
        icon: "warning",
        title: "City Required",
      });
      return;
    }

    if (!formData.state.trim()) {
      Swal.fire({
        icon: "warning",
        title: "State Required",
      });
      return;
    }

    if (!/^\d{6}$/.test(formData.pincode)) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Pincode",
      });
      return;
    }

    try {

      if (editingId) {

        await updateAddress(editingId, formData);

        Swal.fire({
          icon: "success",
          title: "Success",
          text: "Address Updated Successfully",
        });

      } else {

        await addAddress(formData);

        Swal.fire({
          icon: "success",
          title: "Success",
          text: "Address Added Successfully",
        });

      }

      setShowForm(false);

      setEditingId(null);

      setFormData({
        fullName: "",
        mobileNumber: "",
        addressLine: "",
        city: "",
        state: "",
        pincode: "",
      });

      loadAddresses();

    } catch (error) {

      console.log(error);

      Swal.fire({
        icon: "error",
        title: "Failed",
        text:
          error.response?.data?.message ||
          "Operation Failed",
      });

    }
  };
  // ================= Delete Address =================

const handleDelete = async (id) => {

    const result = await Swal.fire({
      title: "Delete Address?",
      text: "You won't be able to recover this address.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, Delete",
    });
  
    if (!result.isConfirmed) {
      return;
    }
  
    try {
  
        await deleteAddress(id);

        setShowForm(false);
        
        setEditingId(null);
        
        setFormData({
          fullName: "",
          mobileNumber: "",
          addressLine: "",
          city: "",
          state: "",
          pincode: "",
        });
        
        Swal.fire({
          icon: "success",
          title: "Deleted",
          text: "Address Deleted Successfully",
        });
        
        loadAddresses();
  
    } catch (error) {
  
      console.log(error);
  
      Swal.fire({
        icon: "error",
        title: "Failed",
        text: error.response?.data?.message || "Unable to Delete Address",
      });
  
    }
  
  };
  if (loading) {

    return <div className="address-loading"><h2>Loading Addresses...</h2></div>;
  }
  return (
    <div className="address-page">
      <div className="address-container">

        <div className="address-header-row">
          <div>
            <span className="address-tag">SAVED LOCATIONS</span>
            <h2>My Addresses</h2>
            <p>Manage your delivery locations for smooth checkout</p>
          </div>

          <button
            className="add-address-btn"
            onClick={() => {

              if (showForm) {

                setShowForm(false);
                setEditingId(null);

                setFormData({
                  fullName: "",
                  mobileNumber: "",
                  addressLine: "",
                  city: "",
                  state: "",
                  pincode: "",
                });

              } else {

                  setEditingId(null);
                
                  setFormData({
                    fullName: "",
                    mobileNumber: "",
                    addressLine: "",
                    city: "",
                    state: "",
                    pincode: "",
                  });
                
                  setShowForm(true);
                
                }

            }}
          >
            {showForm ? "✕ Close Form" : "+ Add New Address"}
          </button>
        </div>

        {showForm && (

          <div className="address-card form-box-card">

            <div className="form-box-header">
              <h3>
                {editingId ? "Update Delivery Address" : "Add New Delivery Address"}
              </h3>
              <p>Enter exact address details to ensure fast delivery</p>
            </div>

            <div className="address-form-grid">
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleChange}
                className="address-input"
              />

              <input
                type="text"
                name="mobileNumber"
                placeholder="10-digit Mobile Number"
                value={formData.mobileNumber}
                onChange={handleChange}
                className="address-input"
              />
            </div>

            <textarea
              name="addressLine"
              placeholder="House No., Building Name, Street, Area"
              value={formData.addressLine}
              onChange={handleChange}
              className="address-input address-textarea"
              rows="3"
            />

            <div className="address-form-grid">
              <input
                type="text"
                name="city"
                placeholder="City / District"
                value={formData.city}
                onChange={handleChange}
                className="address-input"
              />

              <input
                type="text"
                name="state"
                placeholder="State"
                value={formData.state}
                onChange={handleChange}
                className="address-input"
              />

              <input
                type="text"
                name="pincode"
                placeholder="6-digit Pincode"
                value={formData.pincode}
                onChange={handleChange}
                className="address-input"
              />
            </div>

            <div className="address-buttons">

              <button
                className="edit-btn"
                onClick={handleAddAddress}
              >
                {editingId ? "Update Address" : "Save Address"}
              </button>

              <button
                className="delete-btn cancel-action-btn"
                onClick={() => {

                  setShowForm(false);
                  setEditingId(null);

                  setFormData({
                    fullName: "",
                    mobileNumber: "",
                    addressLine: "",
                    city: "",
                    state: "",
                    pincode: "",
                  });

                }}
              >
                Cancel
              </button>

            </div>

          </div>

        )}

{addresses.length === 0 ? (

<div className="no-address">
  <div className="no-address-icon">📍</div>
  <h3>No Address Found</h3>
  <p>Please add your first delivery address to start ordering.</p>
</div>

) : (

  <div className="addresses-grid-list">
    {addresses.map((address) => (

            <div
              className="address-card"
              key={address.id}
            >
              <div className="address-card-top-content">
                <span className="address-home-badge">HOME / OFFICE</span>
                <h3>{address.fullName}</h3>

                <p className="address-line-text">{address.addressLine}</p>

                <p className="address-city-state">
                  {address.city}, {address.state} - <strong>{address.pincode}</strong>
                </p>

                <p className="address-mobile-text">
                  📞 Mobile : <span>{address.mobileNumber}</span>
                </p>
              </div>

              <div className="address-buttons">

                <button
                  className="edit-btn"
                  onClick={() => handleEdit(address)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(address.id)}
                >
                  Delete
                </button>

              </div>

            </div>

          ))}
  </div>

        )}

      </div>
    </div>
  );
}

export default Address;