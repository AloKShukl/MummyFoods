import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, requiredRole }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  /*
   * Normal protected pages:
   * login/token hona enough hai.
   */
  if (!requiredRole) {
    return children;
  }

  /*
   * Admin pages:
   * localStorage me saved user information se role check.
   */
  let user = null;

  try {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      user = JSON.parse(storedUser);
    }
  } catch (error) {
    console.error("Unable to read user information:", error);
  }

  if (user?.role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;