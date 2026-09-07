import { useState } from "react";
import { FaTag, FaCopy, FaCheck } from "react-icons/fa";

function Offers() {
  const [copiedCode, setCopiedCode] = useState("");

  const offersList = [
    {
      id: 1,
      title: "60% OFF up to ₹120",
      subtitle: "On your first order from any restaurant",
      code: "MUMMYNEW",
      validTill: "Valid till 31st Aug",
      bg: "linear-gradient(135deg, #ff5200 0%, #ff3d00 100%)",
    },
    {
      id: 2,
      title: "FLAT ₹150 OFF",
      subtitle: "Applicable on orders above ₹499",
      code: "ROYAL150",
      validTill: "Valid till 15th Sep",
      bg: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)",
    },
    {
      id: 3,
      title: "BUY 1 GET 1 FREE",
      subtitle: "Valid on all South Indian & Desserts",
      code: "BOGOFOOD",
      validTill: "Valid on weekends only",
      bg: "linear-gradient(135deg, #059669 0%, #047857 100%)",
    },
    {
      id: 4,
      title: "FREE DELIVERY",
      subtitle: "On orders above ₹199 for prime members",
      code: "FREEDEL",
      validTill: "Valid for all users",
      bg: "linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)",
    },
  ];

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(""), 2500);
  };

  return (
    <div className="offers-page-wrapper">
      <div className="max-width-container">
        
        <div className="offers-header-box">
          <span className="page-top-label">DISCOUNTS & DEALS</span>
          <h1>Exciting Offers For You</h1>
          <p>Unlock massive savings on your favourite home-cooked meals and restaurant deliveries.</p>
        </div>

        <div className="offers-grid-container">
          {offersList.map((offer) => (
            <div className="offer-card-item" key={offer.id} style={{ background: offer.bg }}>
              <div className="offer-badge"><FaTag /> SAVE BIG</div>
              <h2>{offer.title}</h2>
              <p>{offer.subtitle}</p>
              
              <div className="offer-card-footer">
                <span className="validity-text">{offer.validTill}</span>
                <button 
                  className="copy-code-btn" 
                  onClick={() => handleCopy(offer.code)}
                >
                  {copiedCode === offer.code ? <><FaCheck /> COPIED</> : <><FaCopy /> {offer.code}</>}
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        .offers-page-wrapper {
          width: 100%;
          min-height: 80vh;
          font-family: 'Plus Jakarta Sans', sans-serif;
          background-color: #f8f9fb;
          padding: 40px 0 80px;
        }

        .max-width-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .offers-header-box {
          margin-bottom: 36px;
          background: #ffffff;
          padding: 32px;
          border-radius: 20px;
          border: 1px solid #edf2f7;
          box-shadow: 0 4px 20px rgba(0,0,0,0.03);
        }

        .page-top-label {
          display: inline-block;
          color: #ff5200;
          font-size: 11.5px;
          font-weight: 800;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          margin-bottom: 6px;
        }

        .offers-header-box h1 {
          margin: 0 0 6px;
          font-size: 32px;
          font-weight: 800;
          color: #0f172a;
        }

        .offers-header-box p {
          margin: 0;
          color: #64748b;
          font-size: 15px;
        }

        .offers-grid-container {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 24px;
        }

        .offer-card-item {
          border-radius: 20px;
          padding: 28px;
          color: #ffffff;
          position: relative;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 180px;
        }

        .offer-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(255,255,255,0.2);
          backdrop-filter: blur(4px);
          padding: 4px 10px;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 800;
          width: fit-content;
          margin-bottom: 14px;
        }

        .offer-card-item h2 {
          margin: 0 0 6px;
          font-size: 26px;
          font-weight: 800;
          letter-spacing: -0.5px;
        }

        .offer-card-item p {
          margin: 0 0 24px;
          font-size: 14px;
          opacity: 0.9;
        }

        .offer-card-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid rgba(255,255,255,0.2);
          padding-top: 16px;
        }

        .validity-text {
          font-size: 12.5px;
          opacity: 0.8;
          font-weight: 500;
        }

        .copy-code-btn {
          background: #ffffff;
          color: #0f172a;
          border: none;
          padding: 8px 16px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 800;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 6px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
          transition: transform 0.2s;
        }

        .copy-code-btn:hover {
          transform: scale(1.05);
        }

        @media (max-width: 768px) {
          .offers-grid-container {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

export default Offers;