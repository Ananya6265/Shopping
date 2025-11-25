import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginAPI, registerAPI } from "../services/allAPI";

export default function Login({ insideRegister }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

 const handleSubmit = async () => {
  try {
    const { name, email, password } = formData;

    let response;

    if (insideRegister) {
      // REGISTER
      response = await registerAPI({ name, email, password });
    } else {
      // LOGIN
      response = await loginAPI({ email, password });
    }

    const user = response.user || response.data?.user;
    const token = response.token || response.data?.token;

    if (!user) {
      alert("Invalid server response");
      return;
    }

    localStorage.setItem("token", token);
    localStorage.setItem("role", user.role);

    if (user.role === "admin") {
      navigate("/admin");
    } else {
      navigate("/products");
    }

  } catch (err) {
    alert(err.response?.data?.msg || "Server Error");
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
            color: "#e85656",
            fontSize: "28px",
            letterSpacing: "1px",
          }}
        >
          {insideRegister ? "Create Account" : "Welcome"}
        </h2>

        {/* FORM */}
        {insideRegister && (
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            className="form-control mb-3"
          />
        )}

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="form-control mb-3"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className="form-control mb-3"
        />

        <button
          className="btn w-100"
          style={{
            background: "#e85656",
            color: "white",
            borderRadius: "10px",
            padding: "12px",
            fontSize: "17px",
            fontWeight: "600",
          }}
          onClick={handleSubmit}
        >
          {insideRegister ? "Sign Up" : "Login"}
        </button>

        <p className="text-center mt-3" style={{ fontSize: "15px" }}>
          {insideRegister ? (
            <>
              Already have an account?
              <Link to="/login" style={{ color: "#e85656" }}>
                {" "}
                Login
              </Link>
            </>
          ) : (
            <>
              Don’t have an account?
              <Link to="/register" style={{ color: "#e85656" }}>
                {" "}
                Register
              </Link>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
