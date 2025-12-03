import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Admindashboard from "./pages/Admindashboard";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const PrivateRoute = ({ children, role }) => {
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  if (!token) return <Navigate to="/login" />;
  if (role && user?.role !== role) return <Navigate to="/home" />;

  return children;
};

export default function App() {
  return (
    <>
      <Navbar />

      <ToastContainer
        position="top-center"
        autoClose={3000}
        closeOnClick={false}
        theme="colored"
      />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Login insideRegister={true} />} />
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
        
        <Route
          path="/admin"
          element={
            <PrivateRoute role="admin">
              <Admindashboard />
            </PrivateRoute>
          }
        />
      </Routes>
    </>
  );
}
