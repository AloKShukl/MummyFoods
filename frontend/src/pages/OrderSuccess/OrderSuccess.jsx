import { FaCheckCircle } from "react-icons/fa";
import { Link } from "react-router-dom";
import "./OrderSuccess.css";

function OrderSuccess() {

  return (

    <div className="success-page">

      <div className="success-card">

        <FaCheckCircle className="success-icon" />

        <h1>Order Placed Successfully 🎉</h1>

        <p>
          Thank you for ordering with
          <strong> MummyFoods</strong>.
        </p>

        <div className="order-info">

          <p>
            <strong>Order ID:</strong>
            #MF2026001
          </p>

          <p>
            <strong>Estimated Delivery:</strong>
            30–40 mins
          </p>

        </div>

        <div className="success-buttons">

          <Link
            to="/orders"
            className="track-btn"
          >
            Track Order
          </Link>

          <Link
            to="/"
            className="home-btn"
          >
            Back To Home
          </Link>

        </div>

      </div>

    </div>

  );

}

export default OrderSuccess;