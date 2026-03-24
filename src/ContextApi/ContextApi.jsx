import React, { useState, createContext } from "react";

const CartContext = createContext();

var getCartItems=localStorage.getItem('cartItems');
var getCartItems=JSON.parse(getCartItems);
export default function ContextApi({ children }) {

  const [cartItems, setCartItems] = useState(getCartItems ? getCartItems :[]);
  const [wishlistItems, setWishlistItems] = useState([]);

  const allData = {
    cartItems,
    setCartItems,
    wishlistItems,
    setWishlistItems
  };

  return (

    <CartContext.Provider value={allData}>

      {children}

    </CartContext.Provider>

  );

}

export { CartContext };