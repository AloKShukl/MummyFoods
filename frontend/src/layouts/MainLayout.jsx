import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/footer/Footer";

function MainLayout({ children }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      {/* Top Navigation */}
      <Navbar />

      {/* Dynamic Page Content */}
      <main style={{ flex: 1 }}>
        {children}
      </main>

      {/* Professional Footer */}
      <Footer />
    </div>
  );
}

export default MainLayout;