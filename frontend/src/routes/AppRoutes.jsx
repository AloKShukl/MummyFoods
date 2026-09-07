import { BrowserRouter, Route, Routes } from "react-router-dom";

// Layouts
import MainLayout from "../layouts/MainLayout";
import AdminLayout from "../layouts/AdminLayout";

// Pages
import Home from "../pages/Home/Home";
import Restaurant from "../pages/Restaurant/Restaurant";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import ForgotPassword from "../pages/ForgotPassword/ForgotPassword";
import Profile from "../pages/Profile/Profile";
import Address from "../pages/Address/Address";
import CartPage from "../pages/Cart/CartPage";
import CheckoutPage from "../pages/Checkout/CheckoutPage";
import Orders from "../pages/Orders/Orders";
import OrderSuccess from "../pages/OrderSuccess/OrderSuccess";
import NotFound from "../pages/NotFound/NotFound";
import Offers from "../pages/Offers/Offers";
import Wishlist from "../pages/Wishlist/Wishlist";

// Admin Pages
import AdminDashboard from "../pages/Admin/AdminDashboard";
import AdminUsers from "../pages/Admin/AdminUsers";
import AdminRestaurants from "../pages/Admin/AdminRestaurants";
import AdminCategories from "../pages/Admin/AdminCategories";
import AdminFoodItems from "../pages/Admin/AdminFoodItems";
import AdminOrders from "../pages/Admin/AdminOrders";

// Route Guards
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";
import AdminRoute from "./AdminRoute";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* =========================
            PUBLIC ROUTES
        ========================= */}

        <Route
          path="/"
          element={
            <MainLayout>
              <Home />
            </MainLayout>
          }
        />

        {/* Restaurant List */}
        <Route
          path="/restaurant"
          element={
            <MainLayout>
              <Restaurant />
            </MainLayout>
          }
        />

        {/* Restaurant Detail */}
        <Route
          path="/restaurant/:restaurantId"
          element={
            <MainLayout>
              <Restaurant />
            </MainLayout>
          }
        />

        <Route
          path="/offers"
          element={
            <MainLayout>
              <Offers />
            </MainLayout>
          }
        />

        <Route
          path="/wishlist"
          element={
            <MainLayout>
              <Wishlist />
            </MainLayout>
          }
        />

        {/* =========================
            AUTH ROUTES
        ========================= */}

        <Route
          path="/login"
          element={
            <PublicRoute>
              <MainLayout>
                <Login />
              </MainLayout>
            </PublicRoute>
          }
        />

        <Route
          path="/register"
          element={
            <PublicRoute>
              <MainLayout>
                <Register />
              </MainLayout>
            </PublicRoute>
          }
        />
        <Route
  path="/forgot-password"
  element={
    <PublicRoute>
      <MainLayout>
        <ForgotPassword />
      </MainLayout>
    </PublicRoute>
  }
/>

        {/* =========================
            ADMIN ROUTES
        ========================= */}

        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="restaurants" element={<AdminRestaurants />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="food-items" element={<AdminFoodItems />} />
          <Route path="orders" element={<AdminOrders />} />
        </Route>

        {/* =========================
            PROTECTED USER ROUTES
        ========================= */}

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Profile />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/address"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Address />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <MainLayout>
                <CartPage />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <MainLayout>
                <CheckoutPage />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Orders />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/order-success"
          element={
            <ProtectedRoute>
              <MainLayout>
                <OrderSuccess />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        {/* =========================
            404
        ========================= */}

        <Route
          path="*"
          element={
            <MainLayout>
              <NotFound />
            </MainLayout>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;