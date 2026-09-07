import { useEffect, useRef, useState } from "react";
import {
  Users,
  ShoppingBag,
  UtensilsCrossed,
  TrendingUp,
  ArrowUpRight,
  RefreshCw,
  ShieldCheck,
  Clock,
} from "lucide-react";
import api from "../../api/axios";

function useCountUp(target, duration = 900) {
  const [value, setValue] = useState(0);
  const frameRef = useRef();

  useEffect(() => {
    if (target == null) return;

    const start = performance.now();
    const from = 0;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(from + (target - from) * eased));

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick);
      }
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameRef.current);
  }, [target, duration]);

  return value;
}

function StatCard({ stat, index }) {
  const Icon = stat.icon;
  const animatedValue = useCountUp(stat.value ?? 0);

  return (
    <div
      className={`admin-stat-card tone-${stat.tone}`}
      style={{ animationDelay: `${index * 90}ms` }}
    >
      <div className="stat-top-row">
        <div className="stat-icon">
          <Icon size={24} />
        </div>
        <div className="stat-arrow">
          <ArrowUpRight size={16} />
        </div>
      </div>

      <div className="stat-content">
        <strong>{animatedValue.toLocaleString()}</strong>
        <span>{stat.title}</span>
        <small>{stat.description}</small>
      </div>
    </div>
  );
}

const AdminDashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/admin/dashboard");
      setDashboard(response.data);
      setLastUpdated(new Date());
    } catch (err) {
      console.error("Admin dashboard error:", err);
      setError(
        err.response?.data?.message || "Unable to load dashboard data."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const stats = dashboard
    ? [
        {
          title: "Total Users",
          value: dashboard.totalUsers,
          icon: Users,
          description: "Registered customers",
          tone: "orange",
        },
        {
          title: "Total Orders",
          value: dashboard.totalOrders,
          icon: ShoppingBag,
          description: "Orders placed",
          tone: "blue",
        },
        {
          title: "Food Items",
          value: dashboard.totalFoodItems,
          icon: UtensilsCrossed,
          description: "Available food items",
          tone: "green",
        },
      ]
    : [];

  const formattedTime = lastUpdated
    ? lastUpdated.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    : "";

  if (loading) {
    return (
      <div className="admin-dashboard-page">
        <div className="admin-dashboard-container">
          <div className="admin-skeleton-header">
            <div className="skeleton skeleton-title" />
            <div className="skeleton skeleton-subtitle" />
          </div>

          <div className="admin-stats-grid">
            {[1, 2, 3].map((item) => (
              <div className="admin-stat-card skeleton-card" key={item}>
                <div className="skeleton skeleton-icon" />
                <div>
                  <div className="skeleton skeleton-small" />
                  <div className="skeleton skeleton-number" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

          .admin-dashboard-page {
            min-height: 100vh;
            font-family: 'Plus Jakarta Sans', -apple-system, sans-serif;
            background:
              radial-gradient(circle at top right, rgba(255,107,53,.08), transparent 30%),
              #f8f9fb;
            padding: 40px 24px;
          }

          .admin-dashboard-container {
            max-width: 1250px;
            margin: 0 auto;
          }

          .admin-skeleton-header {
            margin-bottom: 32px;
          }

          .skeleton {
            background: linear-gradient(90deg, #e9ebef 25%, #f4f5f7 37%, #e9ebef 63%);
            background-size: 400% 100%;
            animation: shimmer 1.4s infinite;
            border-radius: 10px;
          }

          .skeleton-title { width: 280px; height: 38px; margin-bottom: 12px; }
          .skeleton-subtitle { width: 420px; max-width: 80%; height: 18px; }

          .admin-stats-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 22px;
          }

          .admin-stat-card {
            min-height: 150px;
            background: white;
            border: 1px solid #eceef2;
            border-radius: 24px;
            padding: 26px;
            display: flex;
            align-items: center;
            gap: 20px;
          }

          .skeleton-icon { width: 58px; height: 58px; border-radius: 16px; }
          .skeleton-small { width: 100px; height: 14px; margin-bottom: 14px; }
          .skeleton-number { width: 80px; height: 32px; }

          @keyframes shimmer {
            0% { background-position: 100% 0; }
            100% { background-position: -100% 0; }
          }

          @media (max-width: 800px) {
            .admin-stats-grid { grid-template-columns: 1fr; }
          }
        `}</style>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-dashboard-page">
        <div className="admin-error-card">
          <div className="error-icon">
            <ShieldCheck size={30} />
          </div>

          <h2>Dashboard unavailable</h2>
          <p>{error}</p>

          <button onClick={fetchDashboard}>
            <RefreshCw size={17} />
            Try Again
          </button>
        </div>

        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

          .admin-dashboard-page {
            min-height: 100vh;
            font-family: 'Plus Jakarta Sans', -apple-system, sans-serif;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 24px;
            background: #f8f9fb;
          }

          .admin-error-card {
            width: min(460px, 100%);
            background: white;
            border: 1px solid #eceef2;
            border-radius: 24px;
            padding: 42px 30px;
            text-align: center;
            box-shadow: 0 18px 50px rgba(20, 20, 30, .08);
          }

          .error-icon {
            width: 64px;
            height: 64px;
            margin: 0 auto 20px;
            border-radius: 18px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #fff1ec;
            color: #ff6b35;
          }

          .admin-error-card h2 { margin: 0 0 10px; font-size: 24px; color: #202124; }
          .admin-error-card p { color: #747982; margin: 0 0 24px; line-height: 1.6; }

          .admin-error-card button {
            border: 0;
            border-radius: 12px;
            background: #ff6b35;
            color: white;
            padding: 12px 20px;
            font-weight: 700;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 8px;
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="admin-dashboard-page">
      <div className="admin-dashboard-container">
        {/* Header */}
        <header className="admin-header">
          <div>
            <div className="admin-eyebrow">
              <ShieldCheck size={15} />
              ADMIN PANEL
            </div>

            <h1>Dashboard</h1>

            <p>Welcome back. Here&apos;s what&apos;s happening with MummyFoods today.</p>
          </div>

          <div className="admin-header-actions">
            {formattedTime && (
              <span className="last-updated">
                <Clock size={13} />
                Updated {formattedTime}
              </span>
            )}

            <button
              className="refresh-button"
              onClick={fetchDashboard}
              title="Refresh dashboard"
            >
              <RefreshCw size={17} />
              Refresh
            </button>
          </div>
        </header>

        {/* Stats */}
        <section className="admin-stats-grid">
          {stats.map((stat, index) => (
            <StatCard stat={stat} index={index} key={stat.title} />
          ))}
        </section>

        {/* Overview */}
        <section className="admin-overview-card">
          <div className="overview-mesh" />

          <div className="overview-icon">
            <TrendingUp size={25} />
          </div>

          <div className="overview-content">
            <span>Platform Overview</span>
            <h2>MummyFoods is up and running</h2>
            <p>
              Your platform currently has <strong>{dashboard?.totalUsers ?? 0}</strong>{" "}
              registered users and <strong>{dashboard?.totalOrders ?? 0}</strong> total
              orders.
            </p>
          </div>

          <div className="overview-badge">
            <span />
            System Active
          </div>
        </section>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        .admin-dashboard-page {
          min-height: 100vh;
          font-family: 'Plus Jakarta Sans', -apple-system, "Segoe UI", sans-serif;
          background:
            radial-gradient(circle at 85% 0%, rgba(255,107,53,.10), transparent 28%),
            radial-gradient(circle at 0% 100%, rgba(70,110,255,.06), transparent 32%),
            #f8f9fb;
          padding: 44px 24px 70px;
        }

        .admin-dashboard-container {
          max-width: 1250px;
          margin: 0 auto;
        }

        .admin-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 24px;
          margin-bottom: 36px;
          padding-bottom: 28px;
          border-bottom: 1px solid #ecedf1;
          animation: fadeUp .5s ease both;
        }

        .admin-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: #ff6b35;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1.4px;
          margin-bottom: 12px;
        }

        .admin-header h1 {
          margin: 0;
          color: #131417;
          font-size: clamp(34px, 5vw, 46px);
          line-height: 1;
          font-weight: 800;
          letter-spacing: -1.6px;
        }

        .admin-header p {
          margin: 14px 0 0;
          color: #767c86;
          font-size: 15px;
          font-weight: 500;
        }

        .admin-header-actions {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .last-updated {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 12.5px;
          font-weight: 600;
          color: #9a9fa8;
        }

        .refresh-button {
          border: 1px solid #e6e8ec;
          background: white;
          color: #26282d;
          padding: 12px 18px;
          border-radius: 13px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-weight: 700;
          font-size: 14px;
          cursor: pointer;
          transition: .2s ease;
          box-shadow: 0 5px 18px rgba(25,25,30,.04);
        }

        .refresh-button:hover {
          transform: translateY(-2px);
          border-color: #ffb69d;
          color: #ff6b35;
          box-shadow: 0 12px 26px rgba(255,107,53,.14);
        }

        .refresh-button:active {
          transform: translateY(0);
        }

        .admin-stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
        }

        .admin-stat-card {
          position: relative;
          overflow: hidden;
          background: rgba(255,255,255,.96);
          border: 1px solid #eceef2;
          border-radius: 24px;
          padding: 28px;
          min-height: 172px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          box-shadow: 0 12px 32px rgba(30,32,40,.05);
          transition: transform .28s cubic-bezier(.22,1,.36,1), box-shadow .28s ease, border-color .28s ease;
          animation: fadeUp .5s ease both;
        }

        .admin-stat-card::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: 24px;
          padding: 1px;
          background: linear-gradient(135deg, var(--tone-a), transparent 60%);
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          opacity: 0;
          transition: opacity .28s ease;
        }

        .admin-stat-card::after {
          content: "";
          position: absolute;
          width: 140px;
          height: 140px;
          border-radius: 50%;
          right: -60px;
          bottom: -70px;
          background: var(--tone-glow);
          transition: transform .4s ease;
        }

        .admin-stat-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 24px 52px rgba(30,32,40,.14);
        }

        .admin-stat-card:hover::before { opacity: 1; }
        .admin-stat-card:hover::after { transform: scale(1.15); }

        .tone-orange { --tone-a: #ff6b35; --tone-glow: rgba(255,107,53,.09); }
        .tone-blue   { --tone-a: #3b6bf6; --tone-glow: rgba(59,107,246,.09); }
        .tone-green  { --tone-a: #22b573; --tone-glow: rgba(34,181,115,.09); }

        .stat-top-row {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          position: relative;
          z-index: 1;
        }

        .stat-icon {
          width: 50px;
          height: 50px;
          border-radius: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--tone-glow);
          color: var(--tone-a);
          transition: transform .28s ease;
        }

        .admin-stat-card:hover .stat-icon {
          transform: scale(1.1) rotate(-5deg);
        }

        .stat-arrow {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #aeb3ba;
          border: 1px solid #eceef2;
          transition: .22s ease;
        }

        .admin-stat-card:hover .stat-arrow {
          background: var(--tone-a);
          border-color: var(--tone-a);
          color: white;
          transform: translate(2px, -2px);
        }

        .stat-content {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
        }

        .stat-content strong {
          color: #131417;
          font-size: 34px;
          line-height: 1.1;
          letter-spacing: -1px;
          margin-bottom: 6px;
          font-variant-numeric: tabular-nums;
        }

        .stat-content span {
          color: #2c2e34;
          font-size: 14.5px;
          font-weight: 700;
        }

        .stat-content small {
          margin-top: 4px;
          color: #a0a5ad;
          font-size: 12px;
          font-weight: 500;
        }

        .admin-overview-card {
          position: relative;
          overflow: hidden;
          margin-top: 24px;
          padding: 32px;
          border-radius: 24px;
          background: linear-gradient(155deg, #1c1e23, #101114);
          color: white;
          display: flex;
          align-items: center;
          gap: 22px;
          box-shadow: 0 20px 50px rgba(20,20,25,.2);
          animation: fadeUp .5s ease .3s both;
        }

        .overview-mesh {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(circle at 90% -10%, rgba(255,107,53,.22), transparent 45%),
            radial-gradient(circle at 10% 120%, rgba(59,107,246,.15), transparent 45%);
          pointer-events: none;
        }

        .overview-icon {
          position: relative;
          z-index: 1;
          width: 58px;
          height: 58px;
          flex: 0 0 58px;
          border-radius: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255,107,53,.16);
          color: #ff8a61;
        }

        .overview-content {
          position: relative;
          z-index: 1;
          flex: 1;
        }

        .overview-content > span {
          color: #ff9b79;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1.1px;
          text-transform: uppercase;
        }

        .overview-content h2 {
          margin: 6px 0 8px;
          font-size: 22px;
          font-weight: 700;
          letter-spacing: -.4px;
        }

        .overview-content p {
          margin: 0;
          color: #aeb3bb;
          font-size: 14.5px;
        }

        .overview-content strong { color: white; }

        .overview-badge {
          position: relative;
          z-index: 1;
          white-space: nowrap;
          padding: 10px 15px;
          border-radius: 30px;
          background: rgba(54, 211, 153, .12);
          color: #6ee7b7;
          font-size: 12.5px;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .overview-badge span {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #38d39f;
          box-shadow: 0 0 0 4px rgba(56,211,159,.12);
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes pulse {
          0%, 100% { box-shadow: 0 0 0 4px rgba(56,211,159,.12); }
          50% { box-shadow: 0 0 0 7px rgba(56,211,159,.05); }
        }

        @media (max-width: 900px) {
          .admin-stats-grid { grid-template-columns: 1fr; }
          .admin-stat-card { min-height: 140px; }
          .admin-overview-card { align-items: flex-start; flex-wrap: wrap; }
          .overview-badge { margin-left: 80px; }
        }

        @media (max-width: 600px) {
          .admin-dashboard-page { padding: 28px 16px 50px; }
          .admin-header { align-items: flex-start; flex-direction: column; }
          .admin-header-actions { width: 100%; justify-content: space-between; }
          .refresh-button { justify-content: center; }
          .admin-stat-card { padding: 22px; }
          .admin-overview-card { padding: 22px; }
          .overview-badge { margin-left: 0; }
        }
      `}</style>
    </div>
  );
};

export default AdminDashboard;