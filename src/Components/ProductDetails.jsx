import React, { useState, useEffect } from "react";
import axios from "axios";

const ProductDetails = () => {

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [mainImage, setMainImage] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {

    axios
      .get("https://www.wscubetech.co/ecommerce-api/productdetails.php?id=156")
      .then((result) => {

        const data = result.data.product;
        setProduct(data);
        setMainImage(data.image);
        setLoading(false);

      })
      .catch((error) => {

        console.log(error);
        setError("Failed to load product.");
        setLoading(false);

      });

  }, []);


  const getDiscountedPrice = () => {

    const price = parseFloat(product.price);
    const discount = parseFloat(product.discount_percentage);

    return (price - (price * discount) / 100).toFixed(2);

  };


  const renderStars = (rating) => {

    return Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        style={{
          color: i < Number(rating) ? "#f39c12" : "#ccc",
          fontSize: "1.2rem",
        }}
      >
        ★
      </span>
    ));

  };


  if (loading) {
    return (
      <div className="text-center my-5">
        <h3>Loading product...</h3>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center my-5 text-danger">
        <h3>{error}</h3>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center my-5">
        <h3>No product found.</h3>
      </div>
    );
  }


  return (

    <div className="container my-5">

      <div className="row details-snippet1">

        {/* LEFT IMAGES */}
        <div className="col-md-7">

          <div className="row">

            <div className="col-md-2 mini-preview">

              {product.multiple_images?.map((img, index) => (

                <img
                  key={index}
                  className="img-fluid"
                  src={img}
                  alt="preview"
                  onClick={() => setMainImage(img)}
                  style={{
                    cursor: "pointer",
                    marginBottom: "10px",
                    border:
                      mainImage === img
                        ? "2px solid orange"
                        : "2px solid transparent",
                  }}
                />

              ))}

            </div>


            <div className="col-md-10">

              <img
                className="img-fluid"
                src={mainImage}
                alt={product.name}
              />

            </div>

          </div>

        </div>


        {/* RIGHT DETAILS */}
        <div className="col-md-5">

          <div className="category">
            <b>Category:</b> {product.category}
          </div>

          <h3>{product.name}</h3>

          <div className="ratings my-2">
            {renderStars(product.rating)}
          </div>

          <div className="price my-2">
            <strong>${getDiscountedPrice()}</strong>
            <strike className="ml-2">${product.price}</strike>
          </div>

          <p>{product.description}</p>

          <p><b>Brand:</b> {product.brand}</p>

          <p>
            <b>Stock:</b>{" "}
            {product.stock === "0"
              ? <span className="text-danger">Out of Stock</span>
              : <span className="text-success">{product.stock} Available</span>}
          </p>

          <div className="row">

            <div className="col-md-3">

              <input
                type="number"
                className="form-control"
                value={quantity}
                min="1"
                onChange={(e) => setQuantity(Number(e.target.value))}
              />

            </div>

            <div className="col-md-9">

              <button className="btn btn-primary btn-block">
                Add To Basket
              </button>

            </div>

          </div>

        </div>

      </div>



      {/* TABS */}

      <div className="additional-details my-5 text-center">

        <ul className="nav nav-tabs justify-content-center">

          <li className="nav-item">
            <a className="nav-link active" data-bs-toggle="tab" href="#home">
              Description
            </a>
          </li>

          <li className="nav-item">
            <a className="nav-link" data-bs-toggle="tab" href="#reviews">
              Reviews
            </a>
          </li>

          <li className="nav-item">
            <a className="nav-link" data-bs-toggle="tab" href="#specs">
              Specifications
            </a>
          </li>

        </ul>


        <div className="tab-content mt-4">

          <div className="tab-pane container active" id="home">
            {product.description}
          </div>

          <div className="tab-pane container fade" id="reviews">
            No reviews yet.
          </div>

          <div className="tab-pane container fade" id="specs">

            <table className="table table-bordered">

              <tbody>

                <tr>
                  <th>Brand</th>
                  <td>{product.brand}</td>
                </tr>

                <tr>
                  <th>Category</th>
                  <td>{product.category}</td>
                </tr>

                <tr>
                  <th>Price</th>
                  <td>${product.price}</td>
                </tr>

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>

  );

};

export default ProductDetails;