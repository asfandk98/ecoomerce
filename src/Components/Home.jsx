import React, { useEffect, useState } from 'react';
import Header from './Header';
import ProductCard from './ProductCard';
import axios from 'axios';

export default function Home() {
  const [products, setProducts] = useState([]);

useEffect(() => {
  axios
    .get('https://www.wscubetech.co/ecommerce-api/products.php', { params: { limit: 28 } })
    .then((result) => {
      console.log('API Response:', result.data.data); // see the keys inside the object
      // Set products using the correct key
      setProducts(result.data.data || []); 
    })
    .catch((error) => {
      console.error(error);
    });
}, []);

  return (
    <>
      
      <div className="container bg-white">
        <div className="text-center p-4">
          <h1>All Products</h1>
        </div>
        <div className="row">
          {products.length > 0 ? (
            products.map((data, index) => <ProductCard productData={data} key={index} />)
          ) : (
            <p className="text-center">Loading products...</p>
          )}
        </div>
      </div>
    </>
  );
}