import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token"); 
    localStorage.removeItem("user");   
    navigate("/");
  };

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
      <Link
        className="navbar-brand fw-bold fs-2"
        to="/"
        style={{
          color: "#ffffff",
          letterSpacing: "1px",
          textShadow: "1px 1px 3px rgba(0,0,0,0.2)",
        }}
      >
        Raynott Decmart
      </Link>

      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav ms-auto fs-5 gap-3">
          <li className="nav-item">
            <Link
              className="nav-link"
              to="/"
              style={{ transition: "0.3s", color: "#ffffff" }}
            >
              Home
            </Link>
          </li>

          <li className="nav-item">
            <Link
              className="nav-link"
              to="/products"
              style={{ transition: "0.3s", color: "#ffffff" }}
            >
              Products
            </Link>
          </li>

          <li className="nav-item">
            <Link
              className="nav-link"
              to="/cart"
              style={{ transition: "0.3s", color: "#ffffff" }}
            >
              Cart
            </Link>
          </li>

          {!token && (
            <li className="nav-item">
              <Link
                className="btn px-4 py-2"
                to="/"
                style={{
                  background: "#ffffff",
                  color: "#ff6b81",
                  borderRadius: "30px",
                  fontWeight: "bold",
                  transition: "0.3s",
                  boxShadow: "0 3px 8px rgba(0,0,0,0.2)",
                }}
              >
                Login
              </Link>
            </li>
          )}

          {token && (
            <li className="nav-item">
              <button
                onClick={handleLogout}
                className="btn px-4 py-2"
                style={{
                  background: "#ffffff",
                  color: "red",
                  borderRadius: "30px",
                  fontWeight: "bold",
                  transition: "0.3s",
                  boxShadow: "0 3px 8px rgba(0,0,0,0.2)",
                  border: "none",
                }}
              >
                Logout
              </button>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}
