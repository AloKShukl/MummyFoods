// import { useEffect, useRef, useState } from "react";

// import {
//   FaBars,
//   FaBell,
//   FaBoxOpen,
//   FaChevronDown,
//   FaGift,
//   FaHeart,
//   FaSearch,
//   FaShoppingCart,
//   FaUserCircle,
//   FaUtensils,
// } from "react-icons/fa";

// import { useCart } from "../../context/CartContext";

// import {
//   Link,
//   NavLink,
//   useLocation,
//   useNavigate,
// } from "react-router-dom";

// import { getCurrentUser } from "../../services/authService";

// import { getWishlist } from "../../services/wishlistService";

// import "./Navbar.css";


// function Navbar() {

//   const navigate = useNavigate();
//   const location = useLocation();

//   const isLoggedIn =
//     !!localStorage.getItem("token");

//   const { cartCount } = useCart();

//   const [user, setUser] = useState(null);

//   const [searchText, setSearchText] = useState("");

//   const [wishlistCount, setWishlistCount] =
//     useState(0);
//   const [showMenu, setShowMenu] =
//     useState(false);

//   const [showNotification, setShowNotification] =
//     useState(false);

//   const [showSidebar, setShowSidebar] =
//     useState(false);

//   const profileRef = useRef(null);


//   // =====================================================
//   // LOAD CURRENT USER
//   // =====================================================

//   const loadCurrentUser = async () => {

//     try {

//       const data =
//         await getCurrentUser();

//       setUser(data);

//     } catch (error) {

//       console.error(
//         "Failed to load user:",
//         error
//       );

//     }

//   };


//   // =====================================================
//   // LOAD WISHLIST COUNT
//   // =====================================================

//   const loadWishlistCount = async () => {

//     const token =
//       localStorage.getItem("token");

//     if (!token) {

//       setWishlistCount(0);

//       return;

//     }

//     try {

//       const data =
//         await getWishlist();

//       if (Array.isArray(data)) {

//         setWishlistCount(data.length);

//       } else {

//         setWishlistCount(0);

//       }

//     } catch (error) {

//       console.error(
//         "Failed to load wishlist count:",
//         error
//       );

//       setWishlistCount(0);

//     }

//   };


//   // =====================================================
//   // LOGOUT
//   // =====================================================

//   const handleLogout = () => {

//     localStorage.removeItem("token");

//     setUser(null);

//     setWishlistCount(0);

//     setShowMenu(false);

//     setShowSidebar(false);

//     navigate("/login");

//     window.location.reload();

//   };

//   // =====================================================
//   // GLOBAL SEARCH
//   // =====================================================

//   const performSearch = () => {
//     const query = searchText.trim();

//     if (!query) {
//       if (location.pathname === "/") {
//         navigate("/");
//       } else {
//         navigate("/restaurant");
//       }

//       return;
//     }

//     if (location.pathname === "/") {
//       navigate(
//         `/?search=${encodeURIComponent(query)}`
//       );

//       return;
//     }

//     navigate(
//       `/restaurant?search=${encodeURIComponent(query)}`
//     );
//   };

//   const handleSearch = (e) => {
//     if (e.key === "Enter") {
//       e.preventDefault();
//       performSearch();
//     }
//   };

//   useEffect(() => {
//     const params = new URLSearchParams(
//       location.search
//     );

//     const query =
//       params.get("search") || "";

//     setSearchText(query);
//   }, [location.search]);

//   // =====================================================
//   // INITIAL LOAD
//   // =====================================================

//   useEffect(() => {

//     if (isLoggedIn) {

//       loadCurrentUser();

//       loadWishlistCount();

//     } else {

//       setUser(null);

//       setWishlistCount(0);

//     }

//     const handleClickOutside = (event) => {

//       if (
//         profileRef.current &&
//         !profileRef.current.contains(
//           event.target
//         )
//       ) {

//         setShowMenu(false);

//       }

//     };

//     document.addEventListener(
//       "mousedown",
//       handleClickOutside
//     );

//     const handleWishlistUpdated = () => {

//       loadWishlistCount();

//     };

//     window.addEventListener(
//       "wishlistUpdated",
//       handleWishlistUpdated
//     );

//     return () => {

//       document.removeEventListener(
//         "mousedown",
//         handleClickOutside
//       );

//       window.removeEventListener(
//         "wishlistUpdated",
//         handleWishlistUpdated
//       );

//     };

//   }, [isLoggedIn]);


//   // =====================================================
//   // RENDER
//   // =====================================================

//   return (

//     <nav className="mf-navbar">

//       <div className="mf-navbar-container">

//         {/* BRAND LOGO */}
//         <Link
//           to="/"
//           className="mf-logo"
//         >

//           <div className="logo-badge">

//             <FaUtensils
//               className="logo-icon-svg"
//             />

//           </div>

//           <span className="logo-text">

//             Mummy

//             <span className="logo-highlight">
//               Foods
//             </span>

//           </span>

//         </Link>

//         {/* GLOBAL SEARCH */}
//         <div className="mf-search">

//           <FaSearch
//             className="search-icon"
//             onClick={performSearch}
//             style={{ cursor: "pointer" }}
//           />

//           <input
//             type="text"
//             placeholder="Search delicious dishes, restaurants..."
//             value={searchText}
//             onChange={(e) => {
//               setSearchText(e.target.value);
//             }}
//             onKeyDown={handleSearch}
//             autoComplete="off"
//             aria-label="Search delicious dishes and restaurants"
//           />

//         </div>

//         {/* DESKTOP MENU */}
//         <div className="mf-menu">

//           <NavLink
//             to="/"
//             className={({ isActive }) =>
//               isActive
//                 ? "nav-link active"
//                 : "nav-link"
//             }
//           >
//             Home
//           </NavLink>

//           <NavLink
//             to="/restaurant"
//             className={({ isActive }) =>
//               isActive
//                 ? "nav-link active"
//                 : "nav-link"
//             }
//           >
//             Restaurants
//           </NavLink>

//           <NavLink
//             to="/offers"
//             className={({ isActive }) =>
//               isActive
//                 ? "nav-link active"
//                 : "nav-link"
//             }
//           >

//             <FaGift />

//             Offers

//           </NavLink>

//           <NavLink
//             to="/orders"
//             className={({ isActive }) =>
//               isActive
//                 ? "nav-link active"
//                 : "nav-link"
//             }
//           >

//             <FaBoxOpen />

//             Orders

//           </NavLink>

//           {/* WISHLIST */}
//           <NavLink
//             to="/wishlist"
//             className={({ isActive }) =>
//               `nav-link wishlist-nav-link ${
//                 isActive ? "active" : ""
//               }`
//             }
//           >

//             <span className="wishlist-nav-icon">

//               <FaHeart />

//               {wishlistCount > 0 && (

//                 <span className="notification-badge">
//                   {wishlistCount > 99 ? "99+" : wishlistCount}
//                 </span>

//               )}

//             </span>

//             Wishlist

//           </NavLink>

//         </div>

//         {/* RIGHT ACTIONS */}
//         <div className="mf-right">

//           {/* CART */}
//           <Link
//             className="cart-btn"
//             to="/cart"
//             title="Shopping Cart"
//           >

//             <FaShoppingCart />

//             {cartCount > 0 && (

//               <span className="notification-badge">
//                 {cartCount > 99 ? "99+" : cartCount}
//               </span>

//             )}

//           </Link>

//           {/* NOTIFICATIONS */}
//           <div
//             className="notification-dropdown"
//             onMouseEnter={() =>
//               setShowNotification(true)
//             }
//             onMouseLeave={() =>
//               setShowNotification(false)
//             }
//           >

//             <button
//               type="button"
//               className="notification-btn"
//               aria-label="Notifications"
//             >

//               <FaBell />

//               <span className="notification-badge">
//                 3
//               </span>

//             </button>

//             {showNotification && (

//               <div className="notification-menu">

//                 <div className="notify-header">
//                   <h4>Notifications</h4>
//                   <span>3 New</span>
//                 </div>

//                 <div className="notify-item">
//                   <span className="notify-emoji">🍕</span>
//                   <div>
//                     <p>Order Confirmed</p>
//                     <small>2 min ago</small>
//                   </div>
//                 </div>

//                 <div className="notify-item">
//                   <span className="notify-emoji">🎉</span>
//                   <div>
//                     <p>Flat 50% OFF Coupon</p>
//                     <small>Today</small>
//                   </div>
//                 </div>

//                 <div className="notify-item">
//                   <span className="notify-emoji">🚚</span>
//                   <div>
//                     <p>Delivery Agent Assigned</p>
//                     <small>Today</small>
//                   </div>
//                 </div>

//               </div>

//             )}

//           </div>

//           {/* AUTH / PROFILE */}
//           {!isLoggedIn ? (

//             <div className="auth-links">
//               <Link to="/login" className="login-link">
//                 Login
//               </Link>
//               <Link to="/register" className="register-link">
//                 Register
//               </Link>
//             </div>

//           ) : (

//             <div
//               className="profile-dropdown"
//               ref={profileRef}
//             >

//               <button
//                 type="button"
//                 className="profile-btn"
//                 onClick={() =>
//                   setShowMenu(!showMenu)
//                 }
//               >
//                 <div className="profile-avatar">
//                   <FaUserCircle />
//                 </div>
//                 <span className="user-name">
//                   {user?.fullName || "Profile"}
//                 </span>
//                 <FaChevronDown
//                   className={`chevron-icon ${
//                     showMenu ? "open" : ""
//                   }`}
//                 />
//               </button>

//               {showMenu && (

//                 <div className="dropdown-menu">

//                   <div className="user-info">
//                     <h5>{user?.fullName || "User"}</h5>
//                     <p>{user?.email}</p>
//                   </div>

//                   <div className="dropdown-divider" />

//                   {user?.role === "ADMIN" && (
//                     <Link
//                       to="/admin/dashboard"
//                       className="dropdown-item admin-link"
//                       onClick={() => setShowMenu(false)}
//                     >
//                       🛡️ Admin Panel
//                     </Link>
//                   )}

//                   <Link
//                     to="/orders"
//                     className="dropdown-item"
//                     onClick={() => setShowMenu(false)}
//                   >
//                     📦 My Orders
//                   </Link>

//                   <Link
//                     to="/wishlist"
//                     className="dropdown-item"
//                     onClick={() => setShowMenu(false)}
//                   >
//                     <span>❤️ Wishlist</span>
//                     {wishlistCount > 0 && (
//                       <span className="dropdown-wishlist-count">
//                         {wishlistCount > 99 ? "99+" : wishlistCount}
//                       </span>
//                     )}
//                   </Link>

//                   <Link
//                     to="/address"
//                     className="dropdown-item"
//                     onClick={() => setShowMenu(false)}
//                   >
//                     📍 Addresses
//                   </Link>

//                   <button
//                     type="button"
//                     className="logout-btn"
//                     onClick={handleLogout}
//                   >
//                     Logout
//                   </button>

//                 </div>

//               )}

//             </div>

//           )}

//           {/* MOBILE MENU BUTTON */}
//           <button
//             type="button"
//             className="mobile-menu-toggle"
//             onClick={() =>
//               setShowSidebar(true)
//             }
//             aria-label="Open menu"
//           >
//             <FaBars />
//           </button>

//         </div>

//       </div>

//       {/* MOBILE SIDEBAR */}
//       {showSidebar && (
//         <>
//           <div
//             className="sidebar-overlay"
//             onClick={() =>
//               setShowSidebar(false)
//             }
//           />
//           <div className="mobile-sidebar">
//             <div className="sidebar-header">
//               <div className="sidebar-logo">
//                 <div className="logo-badge">
//                   <FaUtensils className="logo-icon-svg" />
//                 </div>
//                 <span className="logo-text">
//                   Mummy<span className="logo-highlight">Foods</span>
//                 </span>
//               </div>
//               <button
//                 type="button"
//                 className="close-sidebar"
//                 onClick={() =>
//                   setShowSidebar(false)
//                 }
//               >
//                 ✕
//               </button>
//             </div>

//             <hr className="sidebar-divider" />

//             <nav className="mobile-nav-links">
//               <NavLink to="/" onClick={() => setShowSidebar(false)}>
//                 🏠 Home
//               </NavLink>
//               <NavLink to="/restaurant" onClick={() => setShowSidebar(false)}>
//                 🍕 Restaurants
//               </NavLink>
//               <NavLink to="/offers" onClick={() => setShowSidebar(false)}>
//                 🎁 Offers
//               </NavLink>
//               <NavLink
//                 to="/wishlist"
//                 className="mobile-wishlist-link"
//                 onClick={() => setShowSidebar(false)}
//               >
//                 <span>❤️ Wishlist</span>
//                 {wishlistCount > 0 && (
//                   <span className="mobile-wishlist-badge">
//                     {wishlistCount > 99 ? "99+" : wishlistCount}
//                   </span>
//                 )}
//               </NavLink>
//               <NavLink to="/orders" onClick={() => setShowSidebar(false)}>
//                 📦 Orders
//               </NavLink>
//               <NavLink
//                 to="/cart"
//                 onClick={() => setShowSidebar(false)}
//                 className="mobile-cart-link"
//               >
//                 <span>🛒 Cart</span>
//                 {cartCount > 0 && (
//                   <span className="mobile-cart-badge">
//                     {cartCount > 99 ? "99+" : cartCount}
//                   </span>
//                 )}
//               </NavLink>
//             </nav>

//             {isLoggedIn && user && (
//               <div className="mobile-user-box">
//                 <div className="mobile-user-name">
//                   <FaUserCircle />
//                   <span>{user.fullName}</span>
//                 </div>
//                 <small>{user.email}</small>
//               </div>
//             )}
//           </div>
//         </>
//       )}

//     </nav>

//   );

// }

// export default Navbar;

import { useEffect, useRef, useState } from "react";

import {
  FaBars,
  FaBell,
  FaBoxOpen,
  FaChevronDown,
  FaGift,
  FaHeart,
  FaSearch,
  FaShoppingCart,
  FaUserCircle,
  FaUtensils,
} from "react-icons/fa";

import { useCart } from "../../context/CartContext";

import {
  Link,
  NavLink,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { getCurrentUser } from "../../services/authService";

import { getWishlist } from "../../services/wishlistService";

import "./Navbar.css";


function Navbar() {

  const navigate = useNavigate();
  const location = useLocation();

  const isLoggedIn =
    !!localStorage.getItem("token");

  const { cartCount } = useCart();

  const [user, setUser] = useState(null);

  const [searchText, setSearchText] = useState("");

  const [wishlistCount, setWishlistCount] =
    useState(0);
  const [showMenu, setShowMenu] =
    useState(false);

  const [showNotification, setShowNotification] =
    useState(false);

  const [showSidebar, setShowSidebar] =
    useState(false);

  const profileRef = useRef(null);


  // =====================================================
  // LOAD CURRENT USER
  // =====================================================

  const loadCurrentUser = async () => {

    try {

      const data =
        await getCurrentUser();

      setUser(data);

    } catch (error) {

      console.error(
        "Failed to load user:",
        error
      );

    }

  };


  // =====================================================
  // LOAD WISHLIST COUNT
  // =====================================================

  const loadWishlistCount = async () => {

    const token =
      localStorage.getItem("token");

    if (!token) {

      setWishlistCount(0);

      return;

    }

    try {

      const data =
        await getWishlist();

      if (Array.isArray(data)) {

        setWishlistCount(data.length);

      } else {

        setWishlistCount(0);

      }

    } catch (error) {

      console.error(
        "Failed to load wishlist count:",
        error
      );

      setWishlistCount(0);

    }

  };


  // =====================================================
  // LOGOUT
  // =====================================================

  const handleLogout = () => {

    localStorage.removeItem("token");

    setUser(null);

    setWishlistCount(0);

    setShowMenu(false);

    setShowSidebar(false);

    navigate("/login");

    window.location.reload();

  };

  // =====================================================
  // GLOBAL SEARCH (REAL-TIME AS-YOU-TYPE)
  // =====================================================

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearchText(val);

    const targetPath = location.pathname === "/restaurant" ? "/restaurant" : "/";
    const newUrl = val.trim() 
      ? `${targetPath}?search=${encodeURIComponent(val.trim())}` 
      : targetPath;

    // replace: true se history spam nahi hoti aur focus nahi hatta
    navigate(newUrl, { replace: true });
  };

  const performSearch = () => {
    const query = searchText.trim();
    if (!query) return;

    if (location.pathname === "/") {
      navigate(`/?search=${encodeURIComponent(query)}`, { replace: true });
    } else {
      navigate(`/restaurant?search=${encodeURIComponent(query)}`, { replace: true });
    }
  };

  const handleSearchKey = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      performSearch();
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const query = params.get("search") || "";
    // Sirf tab update karein jab URL ka query state se alag ho (focus loop bachane ke liye)
    if (query !== searchText) {
      setSearchText(query);
    }
  }, [location.search]);

  // =====================================================
  // INITIAL LOAD
  // =====================================================

  useEffect(() => {

    if (isLoggedIn) {

      loadCurrentUser();

      loadWishlistCount();

    } else {

      setUser(null);

      setWishlistCount(0);

    }

    const handleClickOutside = (event) => {

      if (
        profileRef.current &&
        !profileRef.current.contains(
          event.target
        )
      ) {

        setShowMenu(false);

      }

    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    const handleWishlistUpdated = () => {

      loadWishlistCount();

    };

    window.addEventListener(
      "wishlistUpdated",
      handleWishlistUpdated
    );

    return () => {

      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );

      window.removeEventListener(
        "wishlistUpdated",
        handleWishlistUpdated
      );

    };

  }, [isLoggedIn]);


  // =====================================================
  // RENDER
  // =====================================================

  return (

    <nav className="mf-navbar">

      <div className="mf-navbar-container">

        {/* BRAND LOGO */}
        <Link
          to="/"
          className="mf-logo"
        >

          <div className="logo-badge">

            <FaUtensils
              className="logo-icon-svg"
            />

          </div>

          <span className="logo-text">

            Mummy

            <span className="logo-highlight">
              Foods
            </span>

          </span>

        </Link>

        {/* GLOBAL SEARCH */}
        <div className="mf-search">

          <FaSearch
            className="search-icon"
            onClick={performSearch}
            style={{ cursor: "pointer" }}
          />

          <input
            type="text"
            placeholder="Search delicious dishes, restaurants..."
            value={searchText}
            onChange={handleSearchChange}
            onKeyDown={handleSearchKey}
            autoComplete="off"
            aria-label="Search delicious dishes and restaurants"
          />

        </div>

        {/* DESKTOP MENU */}
        <div className="mf-menu">

          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "nav-link active"
                : "nav-link"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/restaurant"
            className={({ isActive }) =>
              isActive
                ? "nav-link active"
                : "nav-link"
            }
          >
            Restaurants
          </NavLink>

          <NavLink
            to="/offers"
            className={({ isActive }) =>
              isActive
                ? "nav-link active"
                : "nav-link"
            }
          >

            <FaGift />

            Offers

          </NavLink>

          <NavLink
            to="/orders"
            className={({ isActive }) =>
              isActive
                ? "nav-link active"
                : "nav-link"
            }
          >

            <FaBoxOpen />

            Orders

          </NavLink>

          {/* WISHLIST */}
          <NavLink
            to="/wishlist"
            className={({ isActive }) =>
              `nav-link wishlist-nav-link ${
                isActive ? "active" : ""
              }`
            }
          >

            <span className="wishlist-nav-icon">

              <FaHeart />

              {wishlistCount > 0 && (

                <span className="notification-badge">
                  {wishlistCount > 99 ? "99+" : wishlistCount}
                </span>

              )}

            </span>

            Wishlist

          </NavLink>

        </div>

        {/* RIGHT ACTIONS */}
        <div className="mf-right">

          {/* CART */}
          <Link
            className="cart-btn"
            to="/cart"
            title="Shopping Cart"
          >

            <FaShoppingCart />

            {cartCount > 0 && (

              <span className="notification-badge">
                {cartCount > 99 ? "99+" : cartCount}
              </span>

            )}

          </Link>

          {/* NOTIFICATIONS */}
          <div
            className="notification-dropdown"
            onMouseEnter={() =>
              setShowNotification(true)
            }
            onMouseLeave={() =>
              setShowNotification(false)
            }
          >

            <button
              type="button"
              className="notification-btn"
              aria-label="Notifications"
            >

              <FaBell />

              <span className="notification-badge">
                3
              </span>

            </button>

            {showNotification && (

              <div className="notification-menu">

                <div className="notify-header">
                  <h4>Notifications</h4>
                  <span>3 New</span>
                </div>

                <div className="notify-item">
                  <span className="notify-emoji">🍕</span>
                  <div>
                    <p>Order Confirmed</p>
                    <small>2 min ago</small>
                  </div>
                </div>

                <div className="notify-item">
                  <span className="notify-emoji">🎉</span>
                  <div>
                    <p>Flat 50% OFF Coupon</p>
                    <small>Today</small>
                  </div>
                </div>

                <div className="notify-item">
                  <span className="notify-emoji">🚚</span>
                  <div>
                    <p>Delivery Agent Assigned</p>
                    <small>Today</small>
                  </div>
                </div>

              </div>

            )}

          </div>

          {/* AUTH / PROFILE */}
          {!isLoggedIn ? (

            <div className="auth-links">
              <Link to="/login" className="login-link">
                Login
              </Link>
              <Link to="/register" className="register-link">
                Register
              </Link>
            </div>

          ) : (

            <div
              className="profile-dropdown"
              ref={profileRef}
            >

              <button
                type="button"
                className="profile-btn"
                onClick={() =>
                  setShowMenu(!showMenu)
                }
              >
                <div className="profile-avatar">
                  <FaUserCircle />
                </div>
                <span className="user-name">
                  {user?.fullName || "Profile"}
                </span>
                <FaChevronDown
                  className={`chevron-icon ${
                    showMenu ? "open" : ""
                  }`}
                />
              </button>

              {showMenu && (

                <div className="dropdown-menu">

                  <div className="user-info">
                    <h5>{user?.fullName || "User"}</h5>
                    <p>{user?.email}</p>
                  </div>

                  <div className="dropdown-divider" />

                  {user?.role === "ADMIN" && (
                    <Link
                      to="/admin/dashboard"
                      className="dropdown-item admin-link"
                      onClick={() => setShowMenu(false)}
                    >
                      🛡️ Admin Panel
                    </Link>
                  )}

                  <Link
                    to="/orders"
                    className="dropdown-item"
                    onClick={() => setShowMenu(false)}
                  >
                    📦 My Orders
                  </Link>

                  <Link
                    to="/wishlist"
                    className="dropdown-item"
                    onClick={() => setShowMenu(false)}
                  >
                    <span>❤️ Wishlist</span>
                    {wishlistCount > 0 && (
                      <span className="dropdown-wishlist-count">
                        {wishlistCount > 99 ? "99+" : wishlistCount}
                      </span>
                    )}
                  </Link>

                  <Link
                    to="/address"
                    className="dropdown-item"
                    onClick={() => setShowMenu(false)}
                  >
                    📍 Addresses
                  </Link>

                  <button
                    type="button"
                    className="logout-btn"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>

                </div>

              )}

            </div>

          )}

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() =>
              setShowSidebar(true)
            }
            aria-label="Open menu"
          >
            <FaBars />
          </button>

        </div>

      </div>

      {/* MOBILE SIDEBAR */}
      {showSidebar && (
        <>
          <div
            className="sidebar-overlay"
            onClick={() =>
              setShowSidebar(false)
            }
          />
          <div className="mobile-sidebar">
            <div className="sidebar-header">
              <div className="sidebar-logo">
                <div className="logo-badge">
                  <FaUtensils className="logo-icon-svg" />
                </div>
                <span className="logo-text">
                  Mummy<span className="logo-highlight">Foods</span>
                </span>
              </div>
              <button
                type="button"
                className="close-sidebar"
                onClick={() =>
                  setShowSidebar(false)
                }
              >
                ✕
              </button>
            </div>

            <hr className="sidebar-divider" />

            <nav className="mobile-nav-links">
              <NavLink to="/" onClick={() => setShowSidebar(false)}>
                🏠 Home
              </NavLink>
              <NavLink to="/restaurant" onClick={() => setShowSidebar(false)}>
                🍕 Restaurants
              </NavLink>
              <NavLink to="/offers" onClick={() => setShowSidebar(false)}>
                🎁 Offers
              </NavLink>
              <NavLink
                to="/wishlist"
                className="mobile-wishlist-link"
                onClick={() => setShowSidebar(false)}
              >
                <span>❤️ Wishlist</span>
                {wishlistCount > 0 && (
                  <span className="mobile-wishlist-badge">
                    {wishlistCount > 99 ? "99+" : wishlistCount}
                  </span>
                )}
              </NavLink>
              <NavLink to="/orders" onClick={() => setShowSidebar(false)}>
                📦 Orders
              </NavLink>
              <NavLink
                to="/cart"
                onClick={() => setShowSidebar(false)}
                className="mobile-cart-link"
              >
                <span>🛒 Cart</span>
                {cartCount > 0 && (
                  <span className="mobile-cart-badge">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
              </NavLink>
            </nav>

            {isLoggedIn && user && (
              <div className="mobile-user-box">
                <div className="mobile-user-name">
                  <FaUserCircle />
                  <span>{user.fullName}</span>
                </div>
                <small>{user.email}</small>
              </div>
            )}
          </div>
        </>
      )}

    </nav>

  );

}

export default Navbar;