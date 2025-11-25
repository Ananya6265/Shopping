import React from "react";
import { Link } from "react-router-dom";
import Card from 'react-bootstrap/Card';
function Cart() {
  return (
    <>

      <div className="row p-4">
        {/* Left Side – Cart Table */}
        <div className="col-lg-8">
          <h2
            className="fw-bold text-success mt-3 text-center"
            style={{ fontFamily: "Playfair Display" }}
          >
            Cart Summary
          </h2>

          <Card className="p-3 shadow mt-4">
            <table style={{ width: "100%" }}>
              <thead>
                <tr style={{ background: "#ffe5ec" }}>
                  <th className="p-4">#</th>
                  <th className="p-4">Title</th>
                  <th className="p-4">Image</th>
                  <th className="p-4">Quantity</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Remove</th>
                </tr>
              </thead>

              {/* Sample Product Row */}
              <tbody>
                <tr>
                  <td className="p-4">1</td>
                  <td className="p-4">Sample Product</td>
                  <td className="p-4">
                    <img
                      src="https://via.placeholder.com/60"
                      alt=""
                      style={{ height: "50px", borderRadius: "5px" }}
                    />
                  </td>
                  <td className="p-4">
                    <button className="btn btn-light border">-</button>
                    <button className="btn btn-light mx-2">1</button>
                    <button className="btn btn-light border">+</button>
                  </td>
                  <td className="p-4">$120</td>
                  <td className="p-4 text-danger" style={{ cursor: "pointer" }}>
                    <i className="fa-solid fa-trash"></i>
                  </td>
                </tr>
              </tbody>
            </table>
          </Card>

          {/* Buttons */}
          <div className="mt-4 d-flex gap-3">
            <button className="btn btn-warning px-4">Empty Cart</button>

            <Link to="/">
              <button className="btn btn-primary px-4">Shop More</button>
            </Link>
          </div>
        </div>

        {/* Right Side – Total card */}
        <div className="col-lg-4 mt-5">
          <Card className="p-3 shadow" style={{ width: "22rem" }}>
            <h3>
              Total Items: <span className="text-danger">1</span>
            </h3>
            <h2>
              Total Amount: <span className="text-danger">$120</span>
            </h2>
            <button
              className="btn w-100 mt-3"
              style={{
                backgroundColor: "#f8a90bff",
                color: "white",
                fontWeight: "bold",
                borderRadius: "30px",
              }}
            >
              CheckOut
            </button>
          </Card>
        </div>
      </div>
    </>
  );
}

export default Cart;
