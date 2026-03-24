import React, { useContext, useEffect, useState } from "react";
import "../assets/css/cart.css";
import { CartContext } from "../ContextApi/ContextApi";
import { toast } from "react-toastify";

export default function Cart() {

  const { cartItems, setCartItems } = useContext(CartContext);

  let[totalValue,setTotalValue]=useState(0);

  useEffect(()=>{

        var sum=0;
        cartItems.forEach((v)=>{
        sum+=v.quantity * v.price
        })
        setTotalValue(sum)
  }),[cartItems];

const deleteCart = (id) => {
  if (window.confirm("Are you sure you want to delete?")) {

    // Filter out the item with matching id
    const finalData = cartItems.filter((v) => v.id !== id);

    setCartItems(finalData);
    localStorage.setItem("cartItems", JSON.stringify(finalData));
    toast.success("Cart item deleted successfully");
  }
};

  const quantityUpdated = (id, type) => {

    let finalData = cartItems.map((v) => {

      if (v.id === id) {

        if (type === "minus") {

          if (v.quantity > 1) {
            return { ...v, quantity: v.quantity - 1 };
          }
          return v;

        } // ➕ PLUS
      else if (type === "plus") {

        if (v.quantity >= 10) {
          toast.error("Cart is full (max 10 items allowed)");
          return v; // stop here
        }

        return { ...v, quantity: v.quantity + 1 };
      }

    }

      return v;
    });

    setCartItems(finalData);
    localStorage.setItem("cartItems", JSON.stringify(finalData));
    toast.success("Cart updated successfully");
  };

  return (
    <div className="container py-3">
      <h3>Shopping Cart</h3>

      <div className="row">

        {/* CART ITEMS */}
        <div className="col-lg-8">
          {cartItems.map((v, i) => (
            <div className="cart-item py-2" key={i}>
              <hr />

              <div className="row">
                <div className="col-md-6">
                  <div className="d-flex justify-content-between mb-3">
                    <img
                      className="cart-image d-block"
                      src={v.image}
                      alt={v.name}
                    />

                    <div className="mx-3">
                      <h5>{v.name}</h5>
                      <h5>Rs. {v.price}</h5>
                    </div>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="d-flex justify-content-between">

                    {/* Quantity Buttons */}
                    <div className="d-flex align-items-center">
                      <button
                        className="btn btn-outline-dark rounded-circle"
                        style={{ width: "35px", height: "35px" }}
                        onClick={() => quantityUpdated(v.id, "minus")}
                      >
                        -
                      </button>

                      <span className="mx-3 fw-bold">{v.quantity}</span>

                      <button
                        className="btn btn-outline-dark rounded-circle"
                        style={{ width: "35px", height: "35px" }}
                        onClick={() => quantityUpdated(v.id, "plus")}
                      >
                        +
                      </button>
                    </div>

                    {/* Price */}
                    <div>
                      <h5>
                        {v.price} × {v.quantity} = Rs. {v.price * v.quantity}
                      </h5>
                    </div>

                    {/* Remove button */}
                    <div>
                      <button onClick={()=>deleteCart(v.id)}
                        type="button"
                        className="btn-close"
                        aria-label="Close"
                      ></button>
                    </div>

                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* ORDER SUMMARY */}
        <div className="col-lg-4">
          <div className="bg-light rounded-3 p-4 sticky-top">
            <h6 className="mb-4">Order Summary</h6>

            <div className="d-flex justify-content-between">
              <div>Subtotal</div>
              <div><strong>{totalValue}</strong></div>
            </div>

            <hr />

            <div className="d-flex justify-content-between">
              <div>Delivery Charge</div>
              <div><strong>{totalValue + 100}</strong></div>
            </div>

            <hr />

            <div className="d-flex justify-content-between">
              <div>Total</div>
              <div><strong>Rs. 5100</strong></div>
            </div>

            <button className="btn btn-primary w-100 mt-4">
              Checkout
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}