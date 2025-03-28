// import React, { useState } from "react";
// import { useParams } from "react-router-dom";
// import { AiOutlineMinus as Minus, AiOutlinePlus as Plus } from "react-icons/ai";

// const products = [
//   { id: 1, name: "Vringra Sea Buckthorn Juice is a natural supplement from the berries of the sea buckthorn plant",
//     benfits:"Vringra Sea Buckthorn Juice is a natural supplement",
//    price: 100,
//    image: "https://www.shaakhiherbals.in/upload/Sea%20Backtron%20Juice%20500%20MLIMG-20240330-WA0031.jpg",
//    description: `About Vringra Sea Buckthorn Juice - Sea Buckthorn Liquid - Immunity Booster Juice
// Vringra Sea Buckthorn Juice is a natural supplement from the berries of the sea buckthorn plant,
//  a shrub originating in the Himalayas.
//   It is also immensely effective for the immune system.
//    Modern research has found that sea buckthorn extract is an important source of omega fatty acid.
// ` },
//   { id: 2, name: "Product 2", price: 150, image: "https://www.shaakhiherbals.in/upload/JASMIN%20HAIR%20OILIMG-20240331-WA0022.jpg", description:  `About Vringra Sea Buckthorn Juice - Sea Buckthorn Liquid - Immunity Booster Juice
//     Vringra Sea Buckthorn Juice is a natural supplement from the berries of the sea buckthorn plant,
//      a shrub originating in the Himalayas.
//       It is also immensely effective for the immune system.
//        Modern research has found that sea buckthorn extract is an important source of omega fatty acid.
//     ` },
//   { id: 3, name: "Product 3", price: 200, image: "https://www.shaakhiherbals.in/upload/AMLA%20HAIR%20OILIMG-20240331-WA0003.jpg", description:  `About Vringra Sea Buckthorn Juice - Sea Buckthorn Liquid - Immunity Booster Juice
//     Vringra Sea Buckthorn Juice is a natural supplement from the berries of the sea buckthorn plant,
//      a shrub originating in the Himalayas.
//       It is also immensely effective for the immune system.
//        Modern research has found that sea buckthorn extract is an important source of omega fatty acid.
//     ` },
//   { id: 4, name: "Product 4", price: 300, image: "https://www.shaakhiherbals.in/upload/Shaakhi%20Aloe%20Neem%20ShopIMG-20240331-WA0024.jpg",description:  `About Vringra Sea Buckthorn Juice - Sea Buckthorn Liquid - Immunity Booster Juice
//     Vringra Sea Buckthorn Juice is a natural supplement from the berries of the sea buckthorn plant,
//      a shrub originating in the Himalayas.
//       It is also immensely effective for the immune system.
//        Modern research has found that sea buckthorn extract is an important source of omega fatty acid.
//     `},
//   { id: 5, name: "Product 5", price: 400, image: "https://www.shaakhiherbals.in/upload/Mirch%20PowderIMG-20240331-WA0026.jpg",description:  `About Vringra Sea Buckthorn Juice - Sea Buckthorn Liquid - Immunity Booster Juice
//     Vringra Sea Buckthorn Juice is a natural supplement from the berries of the sea buckthorn plant,
//      a shrub originating in the Himalayas.
//       It is also immensely effective for the immune system.
//        Modern research has found that sea buckthorn extract is an important source of omega fatty acid.
//     ` },
//     { id: 6, name: "Calcium Tablets", price: 150, image: "https://www.shaakhiherbals.in/upload/Calcium%20Tab.%2030%20IMG-20240330-WA0026.jpg" },
//     { id: 7, name: "Vito Plus", price: 200, image: "https://www.shaakhiherbals.in/upload/Vito%20plusIMG-20240331-WA0019.jpg" },
//     { id: 8, name: "Diabetic Tablets", price: 250, image: "https://www.shaakhiherbals.in/upload/DIABETIC%2060%20TAB.IMG-20240331-WA0004.jpg" },
// ];

// export default function ProductDetails({ addToCart, handleLike }) {
//   const { id } = useParams();
//   const product = products.find((p) => p.id === parseInt(id));

//   // const [cart, setCart] = useState([]); // 🛒 Cart State

//   // if (!product) {
//   //   return <div className="text-center text-red-600 font-bold text-xl mt-10">Product Not Found</div>;
//   // }

//   // // 🛍️ "Add to Cart" Function
//   // const addToCart = (product) => {
//   //   setCart((prevCart) => [...prevCart, product]);
//   // };

//   // // 🗑️ "Remove from Cart" Function
//   // const removeFromCart = (id) => {
//   //   setCart((prevCart) => prevCart.filter((item) => item.id !== id));
//   // };

//   return (
//     <div className=" bg-gray-100 ">
//       <div className="ml-[7%] flex flex-col md:flex-row items-center  min-h-screen">
//       <div className="max-w-xs md:max-w-sm w-full h-120  bg-white shadow-lg rounded-2xl overflow-hidden transition-transform hover:scale-105">
//         <img src={product.image} alt={product.name} className="w-full h-full object-cover p-4" />
//       </div>

//       <div className="p-6 max-w-md text-center md:text-left ml-[10%]">
//         <h2 className="text-2xl font-semibold mb-2">{product.name}</h2>
//         <p className="text-sm">{product.benfits}</p>
//         <p className="text-gray-600 text-lg font-semibold">Price: ₹{product.price}</p>
//         <p className="text-gray-500 mb-4">{product.description}</p>

//         {/* 🛒 Cart Buttons */}
//         <div className="flex justify-center md:justify-start space-x-4">
//           <button 
//             onClick={() => addToCart(product)}
//             className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
//           >
//             Add to Cart
//           </button>

         
//         </div>

        
       
//       </div>
//       </div>
      
//     </div>
//   );
// }
