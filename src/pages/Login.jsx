import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { loginAPI, registerAPI } from "../services/allAPI";
import { toast } from "react-toastify";

export default function Login() {
  const nav = useNavigate();
  const location = useLocation();
  const insideRegister = location.pathname === "/register";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
  e.preventDefault();

  if (!name || !email || !password) {
    toast.error("All fields are required");
    return;
  }

  const reqBody = { name, email, password };

  try {
    setLoading(true);
    const result = await registerAPI(reqBody);
    console.log("REGISTER RESULT:", result);

    if (result?.message === "User registered successfully") {
      toast.success("Registration Successful!");
      nav("/login");
    } else {
      toast.error(result?.message || "Registration failed");
    }
  } catch (err) {
    toast.error(
      err?.response?.data?.message || err?.message || "Something went wrong"
    );
  } finally {
    setLoading(false);
  }
};

 const handleLogin = async (e) => {
  e.preventDefault();

  if (!email || !password) {
    toast.error("Please enter email and password");
    return;
  }

  const reqBody = { email, password };

  try {
    setLoading(true);
    const result = await loginAPI(reqBody);
    console.log("LOGIN RESULT:", result);

    if (result?.token) {
      localStorage.setItem("token", result.token);
      localStorage.setItem("user", JSON.stringify(result.user));

      toast.success(result.message || "Login Successful!"); 

      if (result.user.role === "admin") {
        nav("/admin");
      } else {
        nav("/");
      }
    } else {
      toast.error(result?.message || "Invalid Credentials");
    }
  } catch (err) {
    toast.error(
      err?.response?.data?.message || err?.message || "Something went wrong"
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        padding: "25px",
        fontFamily: "Poppins",
      }}
    >
      <div
        style={{
          width: "95%",
          maxWidth: "26rem",
          padding: "2.5rem",
          borderRadius: "20px",
          background: "white",
          border: "1px solid #f5c1c1",
          boxShadow: "0 8px 25px rgba(0,0,0,0.12)",
        }}
      >
        <h2
          className="text-center fw-bold mb-4"
          style={{
            color: "#f22484ff",
            fontSize: "28px",
            letterSpacing: "1px",
          }}
        >
          {insideRegister ? "Create Account" : "Welcome"}
        </h2>

        <form onSubmit={insideRegister ? handleRegister : handleLogin}>
          {insideRegister && (
            <input
              type="text"
              placeholder="Username"
              className="form-control mb-3"
              style={{ padding: "12px", borderRadius: "12px" }}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            className="form-control mb-3"
            style={{ padding: "12px", borderRadius: "12px" }}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="form-control mb-3"
            style={{ padding: "12px", borderRadius: "12px" }}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="btn w-100 fw-bold"
            style={{
              background: "linear-gradient(135deg, #f76daeff, #f3b4d9ff)",
              color: "#ea043dff",
              borderRadius: "14px",
              padding: "12px",
              fontSize: "18px",
            }}
            disabled={loading}
          >
            {loading ? "Processing..." : insideRegister ? "Sign Up" : "Login"}
          </button>

          <p className="text-center mt-4" style={{ color: "#444" }}>
            {insideRegister ? (
              <>
                Already have an account?{" "}
                <Link to="/login" className="fw-bold" style={{ color: "#e85656" }}>
                  Login
                </Link>
              </>
            ) : (
              <>
                Don’t have an account?{" "}
                <Link
                  to="/register"
                  className="fw-bold"
                  style={{ color: "#e85656" }}
                >
                  Register
                </Link>
              </>
            )}
          </p>
        </form>
      </div>
    </div>
  );
}
