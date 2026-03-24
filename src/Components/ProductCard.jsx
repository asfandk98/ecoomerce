import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../ContextApi/ContextApi";

import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify/unstyled";

export default function ProductCard({ productData }) {

  const { cartItems, setCartItems } = useContext(CartContext);

  const addToCart = (product) => {

    // check if product already exists in cart
    const checkData = cartItems.filter((v) => v.id === product.id);

    let finalData = [];

    if (checkData.length === 0) {

      // product not in cart → add new
      const data = {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1,
      };

      finalData = [data, ...cartItems];

      toast.success("Product added successfully");

    } else {

      // product exists → increase quantity
      const updatedCart = cartItems.map((v) => {

        if (v.id === product.id) {
          return { ...v, quantity: v.quantity + 1 };
        }

        return v;
      });

      finalData = [...updatedCart];

      toast.success("Product quantity updated in cart");

    }

    setCartItems(finalData);
    localStorage.setItem("cartItems", JSON.stringify(finalData));
  };

  return (
    <div className="col-lg-3 col-md-4 col-sm-6 d-flex flex-column align-items-center justify-content-center product-item my-3">

      <div className="product">
        <img src={productData.image} alt={productData.name} />

        <ul className="d-flex align-items-center justify-content-center list-unstyled icons">

          <li className="icon">
            <span className="fas fa-expand-arrows-alt"></span>
          </li>

          <li className="icon mx-3">
            <span className="far fa-heart"></span>
          </li>

          <li className="icon" onClick={() => addToCart(productData)}>
            <span className="fas fa-shopping-bag"></span>
          </li>

        </ul>
      </div>

      <div className="tag bg-red">{productData.category_name}</div>

      <Link
        to={`/product-details/${productData.id}`}
        className="text-decoration-none text-black"
      >

        <div className="title pt-4 pb-1">{productData.name}</div>

        <div className="d-flex align-content-center justify-content-center">
          <span className="fas fa-star"></span>
          <span className="fas fa-star"></span>
          <span className="fas fa-star"></span>
          <span className="fas fa-star"></span>
          <span className="fas fa-star"></span>
        </div>

        <div className="price">{productData.price}</div>

      </Link>

    </div>
  );
}