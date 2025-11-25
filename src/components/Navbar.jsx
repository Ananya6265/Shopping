import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg shadow-sm px-4 py-3"
      style={{
        background: "linear-gradient(90deg, #ff9a9e, #fad0c4)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      {/* Logo */}
      <Link
        className="navbar-brand fw-bold fs-2"
        to="/"
        style={{ 
          color: "#ffffff",
          letterSpacing: "1px",
          textShadow: "1px 1px 3px rgba(0,0,0,0.2)"
        }}
      >
        Raynott Decmart
      </Link>

      {/* Mobile Toggle */}
      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      {/* Nav Items */}
      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav ms-auto fs-5 gap-3">

          <li className="nav-item">
            <Link
              className="nav-link"
              to="/"
              style={{
                transition: "0.3s",
                color: "#ffffff",
              }}
              onMouseOver={(e) => (e.target.style.color = "#4C6EF5")}
              onMouseOut={(e) => (e.target.style.color = "#ffffff")}
            >
              Home
            </Link>
          </li>

          <li className="nav-item">
            <Link
              className="nav-link"
              to="/products"
              style={{ 
                transition: "0.3s",
                color: "#ffffff",
              }}
              onMouseOver={(e) => (e.target.style.color = "#4C6EF5")}
              onMouseOut={(e) => (e.target.style.color = "#ffffff")}
            >
              Products
            </Link>
          </li>

          <li className="nav-item">
            <Link
              className="nav-link"
              to="/cart"
              style={{ 
                transition: "0.3s",
                color: "#ffffff",
              }}
              onMouseOver={(e) => (e.target.style.color = "#4C6EF5")}
              onMouseOut={(e) => (e.target.style.color = "#ffffff")}
            >
              Cart
            </Link>
          </li>

          {/* Login Button */}
          <li className="nav-item">
            <Link
              className="btn px-4 py-2"
              to="/login"
              style={{
                background: "#ffffff",
                color: "#ff6b81",
                borderRadius: "30px",
                fontWeight: "bold",
                transition: "0.3s",
                boxShadow: "0 3px 8px rgba(0,0,0,0.2)",
              }}
              onMouseOver={(e) => {
                e.target.style.background = "#ffd1d9";
                e.target.style.color = "#d6336c";
                e.target.style.boxShadow = "0 4px 12px rgba(0,0,0,0.25)";
              }}
              onMouseOut={(e) => {
                e.target.style.background = "#ffffff";
                e.target.style.color = "#ff6b81";
                e.target.style.boxShadow = "0 3px 8px rgba(0,0,0,0.2)";
              }}
            >
              Login
            </Link>
          </li>

        </ul>
      </div>
    </nav>
  );
}
