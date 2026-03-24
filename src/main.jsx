import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./assets/css/style.css";
import "./assets/css/responsive.css";

import Home from "./Components/Home";
import ProductListing from "./Components/ProductListing";
import ProductDetails from "./Components/ProductDetails";
import RootLayout from "./Components/RootLayout";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.js";
import ContextApi from "./ContextApi/ContextApi";
import Cart from "./Components/Cart";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ContextApi>
    <BrowserRouter>
       

      <Routes>

        <Route element={<RootLayout />}>

          <Route path="/" element={<Home />} />

          <Route
            path="/product-listing/:slug?"
            element={<ProductListing />}
          />

          <Route
            path="/product-details/:id"
            element={<ProductDetails />}
          />

           <Route
            path="cart"
            element={<Cart/>}
          />

        </Route>

      </Routes>

    </BrowserRouter>
    </ContextApi>
  </StrictMode>
);