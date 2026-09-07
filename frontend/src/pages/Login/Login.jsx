// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Swal from "sweetalert2";
// import { loginUser } from "../../services/authService";

// function Login() {
//   const navigate = useNavigate();

//   const [form, setForm] = useState({
//     email: "",
//     password: "",
//   });

//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleLogin = async (e) => {
//     e.preventDefault();

//     if (!form.email || !form.password) {
//       Swal.fire({
//         icon: "warning",
//         title: "Missing Fields",
//         text: "Please enter email and password.",
//       });
//       return;
//     }

//     try {
//       setLoading(true);
    
//       const response = await loginUser(
//         form.email,
//         form.password
//       );
    
//       console.log("LOGIN RESPONSE:", response);
    
//       localStorage.setItem("token", response.token);
    
//       console.log("TOKEN SAVED:", localStorage.getItem("token"));
    
//       Swal.fire({
//         icon: "success",
//         title: "Login Successful",
//         text: response.message,
//         timer: 1500,
//         showConfirmButton: false,
//       });
    
//       navigate("/");
    
//     } catch (error) {
//       console.error(error);

//       Swal.fire({
//         icon: "error",
//         title: "Login Failed",
//         text:
//           error.response?.data?.message ||
//           "Invalid Email or Password",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div
//       className="container"
//       style={{
//         maxWidth: "420px",
//         marginTop: "80px",
//       }}
//     >
//       <h2 className="mb-4 text-center">
//         Login
//       </h2>

//       <form onSubmit={handleLogin}>
//         <div className="mb-3">
//           <label>Email</label>

//           <input
//             type="email"
//             className="form-control"
//             name="email"
//             value={form.email}
//             onChange={handleChange}
//             placeholder="Enter Email"
//           />
//         </div>

//         <div className="mb-3">
//           <label>Password</label>

//           <input
//             type="password"
//             className="form-control"
//             name="password"
//             value={form.password}
//             onChange={handleChange}
//             placeholder="Enter Password"
//           />
//         </div>

//         <button
//           className="btn btn-primary w-100"
//           disabled={loading}
//         >
//           {loading ? "Logging in..." : "Login"}
//         </button>
//       </form>
//     </div>
//   );
// }

// export default Login;





import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import {
  loginUser,
  getCurrentUser,
} from "../../services/authService";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      Swal.fire({
        icon: "warning",
        title: "Missing Fields",
        text: "Please enter email and password.",
      });
      return;
    }

    try {
      setLoading(true);

      const response = await loginUser(form.email, form.password);

      console.log("LOGIN RESPONSE:", response);

      localStorage.setItem("token", response.token);

console.log(
  "TOKEN SAVED:",
  localStorage.getItem("token")
);

// Get logged-in user's complete profile
const currentUser = await getCurrentUser();

console.log(
  "CURRENT USER:",
  currentUser
);

// Save user information including role
localStorage.setItem(
  "user",
  JSON.stringify(currentUser)
);

console.log(
  "USER SAVED:",
  localStorage.getItem("user")
);

Swal.fire({
        icon: "success",
        title: "Login Successful",
        text: response.message,
        timer: 1500,
        showConfirmButton: false,
      });

      navigate("/");
    } catch (error) {
      console.error(error);

      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: error.response?.data?.message || "Invalid Email or Password",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      {/* Left branded panel */}
      <div className="login-left">
        <div className="login-left-content">
          <div className="login-logo">🍽 MummyFoods</div>
          <h1>Welcome Back!</h1>
          <p>Login to track your orders, reorder favorites, and get exclusive deals.</p>

          <div className="login-blob login-blob-1" />
          <div className="login-blob login-blob-2" />
        </div>
      </div>

      {/* Right login form */}
      <div className="login-right">
        <form className="login-card" onSubmit={handleLogin}>
          <h2>Login</h2>
          <p className="login-subtext">Enter your credentials to continue</p>

          <div className="form-group">
            <label>Email</label>
            <div className="input-wrapper">
              <span className="input-icon">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M3 6.5C3 5.67 3.67 5 4.5 5h15c.83 0 1.5.67 1.5 1.5v11c0 .83-.67 1.5-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5v-11Z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <path
                    d="m4 6.5 8 6 8-6"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter Email"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="input-wrapper">
              <span className="input-icon">
                <svg viewBox="0 0 24 24" fill="none">
                  <rect
                    x="5"
                    y="10.5"
                    width="14"
                    height="9.5"
                    rx="2"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <path
                    d="M8 10.5V7.5a4 4 0 1 1 8 0v3"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                </svg>
              </span>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Enter Password"
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((prev) => !prev)}
                tabIndex={-1}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className="login-options">
            <label className="remember-me">
              <input type="checkbox" />
              Remember me
            </label>
            <Link to="/forgot-password" className="forgot-link">
  Forgot Password?
</Link>
          </div>

          <button className="login-btn" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>

          <p className="login-footer-text">
            Don&apos;t have an account? <a href="/register">Register</a>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;