// // components/Dropdown.jsx
// import React from "react";
// import { NavLink } from "react-router-dom";

// const Dropdown = ({ isOpen, items }) => {
//   if (!isOpen || !items || items.length === 0) return null;

//   return (
//     <div className="absolute left-0 mt-4 w-[90vw] max-w-7xl bg-white shadow-lg rounded-lg p-4 z-50 animate-fadeIn">
//       <div className="grid grid-cols-5 gap-6 text-sm border-t border-gray-100">
//         {items.map((category) => (
//           <div key={category.name}>
//             <h4 className="font-bold mb-2 pb-1 border-b-2 border-green-600">
//               {category.name}
//             </h4>
//             <ul className="space-y-1">
//               {category.products.length > 0 ? (
//                 category.products.map((product) => (
//                   <li key={product}>
//                     <NavLink
//                       to={`/category/${category.name.toLowerCase().replace(/\s+/g, '-')}/${product.toLowerCase().replace(/\s+/g, '-')}`}
//                       className={({ isActive }) => 
//                         `block transition-colors ${
//                           isActive 
//                             ? 'text-green-600 font-medium' 
//                             : 'text-green-700 hover:text-green-800'
//                         }`
//                       }
//                     >
//                       {product}
//                     </NavLink>
//                   </li>
//                 ))
//               ) : (
//                 <li className="text-gray-400 italic">No products</li>
//               )}
//             </ul>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Dropdown;