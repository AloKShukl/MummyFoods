import { useEffect, useState } from "react";
import api from "../../api/axios";

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [updatingUserId, setUpdatingUserId] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  // =========================================================
  // GET ALL USERS
  // =========================================================

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setErrorMessage("");

      const response = await api.get("/admin/users");

      setUsers(response.data);
    } catch (error) {
      console.error("Users Error:", error);

      setErrorMessage(
        error.response?.data?.message ||
          "Unable to load users. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================================================
  // ENABLE / DISABLE USER
  // =========================================================

  const handleStatusChange = async (userId, enabled) => {
    try {
      setUpdatingUserId(userId);
      setErrorMessage("");

      const response = await api.put(
        `/admin/users/${userId}/status`,
        null,
        {
          params: {
            enabled,
          },
        }
      );

      const updatedUser = response.data;

      setUsers((currentUsers) =>
        currentUsers.map((user) =>
          user.id === userId ? updatedUser : user
        )
      );

      setSuccessMessage(
        enabled
          ? "User enabled successfully!"
          : "User disabled successfully!"
      );

      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);
    } catch (error) {
      console.error("Update User Status Error:", error);

      setErrorMessage(
        error.response?.data?.message ||
          "Unable to update user status."
      );

      setTimeout(() => {
        setErrorMessage("");
      }, 4000);
    } finally {
      setUpdatingUserId(null);
    }
  };

  // =========================================================
  // SEARCH
  // =========================================================

  const filteredUsers = users.filter((user) => {
    const name = user.fullName?.toLowerCase() || "";
    const email = user.email?.toLowerCase() || "";
    const phone = user.phone?.toLowerCase() || "";

    const search = searchTerm.toLowerCase();

    return (
      name.includes(search) ||
      email.includes(search) ||
      phone.includes(search)
    );
  });

  // =========================================================
  // LOADING
  // =========================================================

  if (loading) {
    return (
      <div className="admin-users-page">
        <div className="users-message">
          <h2>Users Management</h2>
          <p>Loading registered users...</p>
        </div>
      </div>
    );
  }

  // =========================================================
  // PAGE
  // =========================================================

  return (
    <div className="admin-users-page">

      {/* SUCCESS MESSAGE */}
      {successMessage && (
        <div className="user-toast-success">
          ✓ {successMessage}
        </div>
      )}

      {/* ERROR MESSAGE */}
      {errorMessage && (
        <div className="user-toast-error">
          ✕ {errorMessage}
        </div>
      )}

      {/* HEADER */}
      <div className="users-header">
        <div>
          <span className="page-label">
            ADMIN DASHBOARD • ACCOUNTS
          </span>

          <h1>
            Users ({users.length})
          </h1>

          <p>
            Manage all registered customers and system administrators.
          </p>
        </div>
      </div>

      {/* SEARCH */}
      <div className="users-search-row">
        <input
          type="text"
          placeholder="Search users by name, email or phone..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* USERS TABLE */}
      {filteredUsers.length === 0 ? (
        <div className="users-message">
          <div className="empty-icon">👥</div>

          <h2>No Users Found</h2>

          <p>
            {users.length === 0
              ? "There are no registered users yet."
              : "There are no users matching your search query."}
          </p>
        </div>
      ) : (
        <div className="users-table-container">
          <table className="users-table">

            <thead>
              <tr>
                <th>#ID</th>
                <th>User Name</th>
                <th>Email Address</th>
                <th>Phone Number</th>
                <th>Role</th>
                <th>Status</th>
                <th>Joined Date</th>
                <th>Access</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((user) => {

                const isEnabled = user.enabled === true;
                const isUpdating = updatingUserId === user.id;

                const roleName =
                  user.role?.toString() || "CUSTOMER";

                const joinedDate = user.createdAt
                  ? new Date(user.createdAt).toLocaleDateString(
                      "en-IN",
                      {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      }
                    )
                  : "-";

                return (
                  <tr key={user.id}>

                    {/* ID */}
                    <td>
                      <span className="user-id-tag">
                        #{user.id}
                      </span>
                    </td>

                    {/* NAME */}
                    <td>
                      <div className="user-name-cell">

                        <div className="user-avatar">
                          {user.fullName?.charAt(0)?.toUpperCase() || "U"}
                        </div>

                        <strong>
                          {user.fullName || "Unknown User"}
                        </strong>

                      </div>
                    </td>

                    {/* EMAIL */}
                    <td>
                      {user.email || "-"}
                    </td>

                    {/* PHONE */}
                    <td>
                      {user.phone || "-"}
                    </td>

                    {/* ROLE */}
                    <td>
                      <span
                        className={`role-badge ${
                          roleName.toLowerCase()
                        }`}
                      >
                        {roleName}
                      </span>
                    </td>

                    {/* STATUS */}
                    <td>
                      <span
                        className={`status-pill ${
                          isEnabled ? "active" : "inactive"
                        }`}
                      >
                        {isEnabled ? "Active" : "Inactive"}
                      </span>
                    </td>

                    {/* JOINED DATE */}
                    <td>
                      {joinedDate}
                    </td>

                    {/* ACCESS */}
                    <td>
                      <button
                        className={
                          isEnabled
                            ? "user-disable-btn"
                            : "user-enable-btn"
                        }
                        disabled={isUpdating}
                        onClick={() =>
                          handleStatusChange(
                            user.id,
                            !isEnabled
                          )
                        }
                      >
                        {isUpdating
                          ? "Updating..."
                          : isEnabled
                          ? "Disable"
                          : "Enable"}
                      </button>
                    </td>

                  </tr>
                );
              })}
            </tbody>

          </table>
        </div>
      )}

      {/* STYLES */}
      <style>{`

        @import url(
          'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap'
        );

        .admin-users-page {
          width: 100%;
          max-width: 1400px;
          margin: 0 auto;
          padding: 32px 24px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          color: #111827;
          background-color: #fafafa;
          min-height: 100vh;
        }

        .users-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 24px;
          background: #ffffff;
          padding: 28px 32px;
          border-radius: 16px;
          border: 1px solid #f3f4f6;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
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

        .users-header h1 {
          margin: 0;
          font-size: 32px;
          font-weight: 800;
          color: #0f172a;
        }

        .users-header p {
          margin: 6px 0 0;
          color: #64748b;
          font-size: 15px;
        }

        .users-search-row {
          margin-bottom: 28px;
        }

        .users-search-row input {
          width: 100%;
          max-width: 450px;
          padding: 12px 18px;
          border-radius: 10px;
          border: 1px solid #cbd5e1;
          background: #ffffff;
          font-size: 14.5px;
          outline: none;
        }

        .users-search-row input:focus {
          border-color: #ff5200;
          box-shadow: 0 0 0 3px rgba(255, 82, 0, 0.1);
        }

        .users-table-container {
          background: #ffffff;
          border-radius: 16px;
          border: 1px solid #eef2f6;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);
          overflow-x: auto;
        }

        .users-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          font-size: 14px;
        }

        .users-table th {
          background: #f8fafc;
          color: #475569;
          font-weight: 700;
          padding: 16px 20px;
          border-bottom: 1px solid #e2e8f0;
          white-space: nowrap;
        }

        .users-table td {
          padding: 16px 20px;
          border-bottom: 1px solid #f1f5f9;
          color: #1e293b;
          vertical-align: middle;
        }

        .users-table tr:last-child td {
          border-bottom: none;
        }

        .users-table tr:hover {
          background-color: #fcfcfc;
        }

        .user-id-tag {
          font-size: 11.5px;
          font-weight: 700;
          color: #64748b;
          background: #f1f5f9;
          padding: 3px 8px;
          border-radius: 6px;
        }

        .user-name-cell {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 180px;
        }

        .user-avatar {
          width: 36px;
          height: 36px;
          min-width: 36px;
          border-radius: 50%;
          background: #fff5f0;
          color: #ff5200;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 15px;
          border: 1px solid #ffd8c7;
        }

        .role-badge {
          display: inline-block;
          padding: 4px 10px;
          border-radius: 6px;
          font-size: 11.5px;
          font-weight: 800;
          letter-spacing: 0.5px;
        }

        .role-badge.admin {
          background: #eff6ff;
          color: #1d4ed8;
          border: 1px solid #bfdbfe;
        }

        .role-badge.customer {
          background: #f8fafc;
          color: #475569;
          border: 1px solid #e2e8f0;
        }

        .status-pill {
          display: inline-block;
          padding: 4px 10px;
          border-radius: 20px;
          font-size: 11.5px;
          font-weight: 700;
        }

        .status-pill.active {
          background: #ecfdf5;
          color: #047857;
        }

        .status-pill.inactive {
          background: #fef2f2;
          color: #b91c1c;
        }

        .user-enable-btn,
        .user-disable-btn {
          padding: 7px 14px;
          border-radius: 8px;
          font-size: 12.5px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
        }

        .user-enable-btn {
          background: #ecfdf5;
          border: 1px solid #a7f3d0;
          color: #047857;
        }

        .user-enable-btn:hover {
          background: #d1fae5;
          border-color: #059669;
        }

        .user-disable-btn {
          background: #ffffff;
          border: 1px solid #fecaca;
          color: #dc2626;
        }

        .user-disable-btn:hover {
          background: #fef2f2;
          border-color: #dc2626;
        }

        .user-enable-btn:disabled,
        .user-disable-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .user-toast-success,
        .user-toast-error {
          position: fixed;
          top: 24px;
          right: 24px;
          z-index: 100000;
          color: #ffffff;
          padding: 12px 20px;
          border-radius: 10px;
          font-weight: 700;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
        }

        .user-toast-success {
          background: #059669;
        }

        .user-toast-error {
          background: #dc2626;
        }

        .users-message {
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

        @media (max-width: 768px) {

          .admin-users-page {
            padding: 24px 16px;
          }

          .users-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
          }

          .users-header h1 {
            font-size: 26px;
          }

          .users-search-row input {
            max-width: 100%;
          }

        }

      `}</style>
    </div>
  );
}

export default AdminUsers;