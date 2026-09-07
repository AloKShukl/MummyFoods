import {
  LayoutDashboard,
  Users,
  Store,
  Tags,
  UtensilsCrossed,
  ShoppingBag,
  ArrowLeft,
  Utensils,
} from "lucide-react";
import { Link, NavLink, Outlet } from "react-router-dom";
import "./AdminLayout.css";

function AdminLayout() {
  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <div className="admin-brand-icon">
            <Utensils size={20} color="#FFFFFF" />
          </div>
          <div className="admin-brand-text">
            <h2>
              Mummy<span>Foods</span>
            </h2>
            <span className="admin-badge">ADMIN PORTAL</span>
          </div>
        </div>

        <nav className="admin-nav">
          <p className="admin-nav-title">OVERVIEW</p>

          <NavLink
            to="/admin/dashboard"
            className={({ isActive }) =>
              isActive ? "admin-nav-link active" : "admin-nav-link"
            }
            end
          >
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </NavLink>

          <p className="admin-nav-title">MANAGEMENT</p>

          <NavLink
            to="/admin/users"
            className={({ isActive }) =>
              isActive ? "admin-nav-link active" : "admin-nav-link"
            }
          >
            <Users size={18} />
            <span>Users</span>
          </NavLink>

          <NavLink
            to="/admin/restaurants"
            className={({ isActive }) =>
              isActive ? "admin-nav-link active" : "admin-nav-link"
            }
          >
            <Store size={18} />
            <span>Restaurants</span>
          </NavLink>

          <NavLink
            to="/admin/categories"
            className={({ isActive }) =>
              isActive ? "admin-nav-link active" : "admin-nav-link"
            }
          >
            <Tags size={18} />
            <span>Categories</span>
          </NavLink>

          <NavLink
            to="/admin/food-items"
            className={({ isActive }) =>
              isActive ? "admin-nav-link active" : "admin-nav-link"
            }
          >
            <UtensilsCrossed size={18} />
            <span>Food Items</span>
          </NavLink>

          <NavLink
            to="/admin/orders"
            className={({ isActive }) =>
              isActive ? "admin-nav-link active" : "admin-nav-link"
            }
          >
            <ShoppingBag size={18} />
            <span>Orders</span>
          </NavLink>
        </nav>

        <div className="admin-sidebar-bottom">
          <Link to="/" className="back-to-store">
            <ArrowLeft size={16} />
            <span>Back to Store</span>
          </Link>
        </div>
      </aside>

      {/* Main Outlet */}
      <main className="admin-content">
        <div className="admin-content-inner">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default AdminLayout;