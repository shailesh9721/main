// import React, { createContext, useContext, useState } from "react";

// // Cart Context बनाएंगे
// const CartContext = createContext();

// // CartProvider बनाएंगे
// export function CartProvider({ children }) {
//   const [cart, setCart] = useState([]);

//   const addToCart = (product) => {
//     setCart((prev) => [...prev, product]);
//   };

//   return (
//     <CartContext.Provider value={{ cart, addToCart }}>
//       {children}
//     </CartContext.Provider>
//   );
// }

// // Context को यूज़ करने के लिए कस्टम Hook
// export const useCart = () => useContext(CartContext);
