import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../ContextApi/ContextApi';
import { ToastContainer } from 'react-toastify';

export default function Header() {
  const [categories, setCategories] = useState([]);

  let {cartItems} = useContext(CartContext);

  useEffect(() => {
    axios
      .get('https://www.wscubetech.co/ecommerce-api/categories.php')
      .then((result) => {
        // dummyjson returns an array of strings
        setCategories(result.data.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
<ToastContainer/>
  return (
    <div className="container-fluid shadow px-5 position-sticky top-0 bg-white z-2">
      <nav className="navbar navbar-expand-md navbar-light bg-white">
        <div className="container-fluid p-0">
          <Link className="navbar-brand text-uppercase fw-800" to="/">
            <img
              className="img-brand"
              src="https://www.wscubetech.com/images/ws-cube-white-logo.svg"
              width="200px"
            />
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#myNav"
            aria-controls="myNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="fas fa-bars"></span>
          </button>

          <div className="collapse navbar-collapse" id="myNav">
            <div className="navbar-nav ms-auto">
              <Link className="nav-link active" aria-current="page" to="/Product-Listing">
                All
              </Link>

              {
              
              categories.map((v, i) => {

                return(
(i<9) ?
     <Link className="nav-link" to={`/product-listing/${v.slug}`}>
               {v.name}
              </Link>

              :
              ''
                )
               
})
              
              }
<Link className='ms-3' to="/cart">
<button type="button" class="btn btn-outline-primary  position-relative">
    <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
{cartItems.length}
  </span>
    View Cart</button>
</Link>
          
           
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}