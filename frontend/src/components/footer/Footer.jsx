import {
  FaApple,
  FaArrowRight,
  FaEnvelope,
  FaFacebookF,
  FaGooglePlay,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaTwitter,
  FaUtensils,
} from "react-icons/fa";
import { Link } from "react-router-dom";

function Footer() {
  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for subscribing to MummyFoods updates!");
  };

  return (
    <footer className="mf-footer-container">
      {/* Top Newsletter Banner Section */}
      <div className="mf-newsletter-strip">
        <div className="max-width-container newsletter-flex">
          <div className="newsletter-text">
            <h3>Get ₹100 OFF on your first home-style meal!</h3>
            <p>Subscribe to our newsletter for secret recipes, exclusive discount codes, and new restaurant arrivals.</p>
          </div>
          <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
            <div className="input-group">
              <FaEnvelope className="newsletter-input-icon" />
              <input 
                type="email" 
                placeholder="Enter your email address..." 
                required 
                aria-label="Email address"
              />
            </div>
            <button type="submit" className="newsletter-btn">
              <span>Subscribe</span>
              <FaArrowRight size={14} />
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer Links & Info Grid */}
      <div className="mf-footer-content max-width-container">
        
        {/* Column 1: Brand Info */}
        <div className="footer-col brand-col">
          <div className="footer-logo">
            <div className="footer-logo-badge">
              <FaUtensils size={18} color="#ffffff" />
            </div>
            <span className="footer-logo-text">
              Mummy<span className="highlight">Foods</span>
            </span>
          </div>
          <p className="footer-desc">
            Bringing the authentic taste of home-cooked meals straight to your doorstep. Prepared with pure organic ingredients, absolute hygiene, and a mother's touch of love.
          </p>
          <div className="footer-socials">
            <a href="#facebook" aria-label="Facebook"><FaFacebookF /></a>
            <a href="#instagram" aria-label="Instagram"><FaInstagram /></a>
            <a href="#twitter" aria-label="Twitter"><FaTwitter /></a>
            <a href="#linkedin" aria-label="LinkedIn"><FaLinkedinIn /></a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="footer-col">
          <h3>Explore</h3>
          <ul className="footer-links">
            <li><Link to="/">Home Dashboard</Link></li>
            <li><Link to="/restaurant">Explore Restaurants</Link></li>
            <li><Link to="/offers">Special Offers</Link></li>
            <li><Link to="/orders">Track My Orders</Link></li>
            <li><Link to="/wishlist">My Wishlist</Link></li>
          </ul>
        </div>

        {/* Column 3: Contact Info */}
        <div className="footer-col">
          <h3>Headquarters</h3>
          <ul className="footer-contact-list">
            <li>
              <FaMapMarkerAlt className="contact-icon" />
              <span>Sector 62, Institutional Area, Noida, UP, India - 201309</span>
            </li>
            <li>
              <FaPhoneAlt className="contact-icon" />
              <span>+91 95821 48293</span>
            </li>
            <li>
              <FaEnvelope className="contact-icon" />
              <span>support@mummyfoods.com</span>
            </li>
          </ul>
        </div>

        {/* Column 4: App Download & Playstore */}
        <div className="footer-col">
          <h3>Experience Mobile App</h3>
          <p className="footer-app-desc">Download our app for exclusive flash discounts and instant live delivery tracking.</p>
          
          <div className="app-store-buttons">
            <button className="store-btn" onClick={() => alert("Redirecting to Google Play Store...")}>
              <FaGooglePlay className="store-icon" />
              <div className="store-text">
                <small>GET IT ON</small>
                <strong>Google Play</strong>
              </div>
            </button>

            <button className="store-btn" onClick={() => alert("Redirecting to Apple App Store...")}>
              <FaApple className="store-icon apple" />
              <div className="store-text">
                <small>Download on the</small>
                <strong>App Store</strong>
              </div>
            </button>
          </div>
        </div>

      </div>

      {/* Bottom Copyright Strip */}
      <div className="footer-bottom-bar">
        <div className="max-width-container bottom-flex">
          <p>© {new Date().getFullYear()} MummyFoods Technologies Pvt. Ltd. All rights reserved.</p>
          <div className="legal-links">
            <a href="#privacy">Privacy Policy</a>
            <span>•</span>
            <a href="#terms">Terms of Service</a>
            <span>•</span>
            <a href="#security">Security & Compliance</a>
          </div>
        </div>
      </div>

      {/* Embedded Styling for Corporate Polish */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        .mf-footer-container {
          background-color: #070b19;
          color: #94a3b8;
          font-family: 'Plus Jakarta Sans', sans-serif;
          border-top: 1px solid #131d35;
          margin-top: auto;
        }

        .max-width-container {
          max-width: 1300px;
          margin: 0 auto;
          padding: 0 24px;
        }

        /* Newsletter Strip */
        .mf-newsletter-strip {
          background: linear-gradient(135deg, #0f172a 0%, #16223f 100%);
          border-bottom: 1px solid #1e293b;
          padding: 30px 0;
        }

        .newsletter-flex {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
        }

        .newsletter-text h3 {
          color: #ffffff;
          font-size: 18px;
          font-weight: 800;
          margin: 0 0 6px;
          letter-spacing: -0.3px;
        }

        .newsletter-text p {
          margin: 0;
          font-size: 13.5px;
          color: #94a3b8;
        }

        .newsletter-form {
          display: flex;
          gap: 12px;
          max-width: 450px;
          width: 100%;
        }

        .input-group {
          position: relative;
          flex: 1;
        }

        .newsletter-input-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: #64748b;
          font-size: 14px;
        }

        .newsletter-form input {
          width: 100%;
          background: #0b1329;
          border: 1px solid #283548;
          padding: 12px 16px 12px 44px;
          border-radius: 30px;
          color: #ffffff;
          font-size: 13.5px;
          outline: none;
          transition: all 0.2s ease;
        }

        .newsletter-form input:focus {
          border-color: #ff5200;
          box-shadow: 0 0 0 3px rgba(255, 82, 0, 0.15);
        }

        .newsletter-btn {
          background: #ff5200;
          color: #ffffff;
          border: none;
          padding: 10px 22px;
          border-radius: 30px;
          font-weight: 700;
          font-size: 13.5px;
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          transition: all 0.25s ease;
          flex-shrink: 0;
        }

        .newsletter-btn:hover {
          background: #e04800;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(255, 82, 0, 0.3);
        }

        /* Main Content Grid */
        .mf-footer-content {
          display: grid;
          grid-template-columns: 1.4fr 0.8fr 1.1fr 1.3fr;
          gap: 45px;
          padding: 60px 24px 50px;
        }

        .footer-col h3 {
          color: #ffffff;
          font-size: 15px;
          font-weight: 800;
          margin: 0 0 22px;
          letter-spacing: -0.2px;
          text-transform: uppercase;
          font-size: 12.5px;
          letter-spacing: 0.8px;
        }

        /* Brand Column */
        .footer-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 16px;
        }

        .footer-logo-badge {
          width: 36px;
          height: 36px;
          background: #ff5200;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(255, 82, 0, 0.3);
        }

        .footer-logo-text {
          font-size: 22px;
          font-weight: 800;
          color: #ffffff;
          letter-spacing: -0.5px;
        }

        .footer-logo-text .highlight {
          color: #ff5200;
        }

        .footer-desc {
          font-size: 13.5px;
          line-height: 1.7;
          margin: 0 0 22px;
          color: #94a3b8;
        }

        .footer-socials {
          display: flex;
          gap: 10px;
        }

        .footer-socials a {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #111827;
          border: 1px solid #1f293d;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          transition: all 0.25s ease;
          text-decoration: none;
        }

        .footer-socials a:hover {
          background: #ff5200;
          border-color: #ff5200;
          transform: translateY(-3px);
          box-shadow: 0 4px 12px rgba(255, 82, 0, 0.3);
        }

        /* Quick Links */
        .footer-links {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .footer-links a {
          color: #94a3b8;
          text-decoration: none;
          font-size: 13.5px;
          font-weight: 500;
          transition: all 0.2s;
        }

        .footer-links a:hover {
          color: #ff5200;
          padding-left: 6px;
        }

        /* Contact List */
        .footer-contact-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .footer-contact-list li {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          font-size: 13px;
          line-height: 1.55;
          color: #94a3b8;
        }

        .contact-icon {
          color: #ff5200;
          font-size: 14px;
          margin-top: 3px;
          flex-shrink: 0;
        }

        /* App Store Buttons */
        .footer-app-desc {
          font-size: 13px;
          margin: 0 0 16px;
          color: #94a3b8;
          line-height: 1.55;
        }

        .app-store-buttons {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .store-btn {
          background: #111827;
          border: 1px solid #1f293d;
          color: #ffffff;
          padding: 9px 14px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
          transition: all 0.25s ease;
          text-align: left;
        }

        .store-btn:hover {
          background: #19233c;
          border-color: #ff5200;
          transform: translateY(-2px);
        }

        .store-icon {
          font-size: 24px;
          color: #ffffff;
        }

        .store-text {
          display: flex;
          flex-direction: column;
        }

        .store-text small {
          font-size: 8.5px;
          color: #94a3b8;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .store-text strong {
          font-size: 13.5px;
          font-weight: 700;
          color: #ffffff;
        }

        /* Bottom Bar */
        .footer-bottom-bar {
          background: #04070e;
          padding: 20px 0;
          border-top: 1px solid #111827;
        }

        .bottom-flex {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 12.5px;
          color: #64748b;
          flex-wrap: wrap;
          gap: 12px;
        }

        .bottom-flex p {
          margin: 0;
        }

        .legal-links {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .legal-links a {
          color: #64748b;
          text-decoration: none;
          transition: color 0.2s;
        }

        .legal-links a:hover {
          color: #ffffff;
        }

        /* Responsive Media Queries */
        @media (max-width: 1024px) {
          .newsletter-flex {
            flex-direction: column;
            align-items: flex-start;
          }
          .newsletter-form {
            max-width: 100%;
          }
          .mf-footer-content {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 36px;
          }
        }

        @media (max-width: 600px) {
          .mf-footer-content {
            grid-template-columns: 1fr;
            gap: 32px;
          }
          .bottom-flex {
            flex-direction: column; 
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
}

export default Footer;