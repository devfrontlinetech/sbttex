import Header from "../layouts/header/header.jsx";
import Footer from "../layouts/footer/footer.jsx";
import AllProducts from "./category/all-product.jsx";
import "../../assets/css/page/products.css";

const Products = () => {
  return (
    <div className="products-page">
      <Header />

      <section className="product-category-section">
        <AllProducts />
      </section>

      <Footer />
    </div>
  );
};

export default Products;

// OLD CODE 31-01-2026

// import { useState, useEffect } from "react";
// import Header from "../layouts/header/header.jsx";
// import "../../assets/css/page/products.css";
// import { useNavigate } from "react-router-dom";

// import AllProducts from "./category/all-product.jsx";
// import LivingHall from "./category/living-linen.jsx";
// import KitchenLinen from "./category/kitchen-linen.jsx";
// import BedLinen from "./category/bed-linen.jsx";
// import BathLinen from "./category/bath-linen.jsx";
// import Footer from "../layouts/footer/footer.jsx";

// const categoryComponents = {
//   "All Products": <AllProducts />,
//   "Living Hall": <LivingHall />,
//   "Kitchen Linen": <KitchenLinen />,
//   "Bed Linen": <BedLinen />,
//   "Bath Linen": <BathLinen />,
// };

// const categoryDropdowns = {
//   "All Products": [],
//   "Living Hall": [
//     { name: "Sofa Cloth", link: "/sofa-cloth" },
//     { name: "Chair Cloth", link: "/chair-cloth" },
//     { name: "Door Mat", link: "/door-mat" },
//     { name: "Curtains", link: "/curtains" },
//     { name: "Cushion Covers", link: "/cushion-covers" },
//     { name: "Table Cloth", link: "/table-cloth" },
//     { name: "Carpet / Rug", link: "/carpet-rug" },
//   ],

//   "Kitchen Linen": [
//     { name: "Kitchen Towels", link: "/kitchen-towel" },
//     { name: "Table Cloth", link: "/table-cloth" },
//     { name: "Napkins", link: "/napkin" },
//     { name: "Dish Towels / Tea Towels", link: "/dish-towel" },
//     { name: "Aprons", link: "/aprons" },
//     { name: "Oven Mitts / Pot Holders", link: "/oven-mitt" },
//     { name: "Kitchen Rugs / Mats", link: "/kitchen-rugs-matts" },
//   ],

//   "Bed Linen": [
//     { name: "Bedsheets", link: "/bed-sheets" },
//     { name: "Pillow Covers", link: "/pillow-covers" },
//     { name: "Duvets", link: "/duvets" },
//     { name: "Blankets", link: "/blankets" },
//     { name: "Mosquito Nets", link: "/mosquito-nets" },
//   ],
//   "Bath Linen": [
//     { name: "Bath Towels", link: "/bath-towel" },
//     { name: "Bath Mats", link: "/bath-mats" },
//     { name: "Bathrobes", link: "/bath-robes" },
//     { name: "Shower Curtains", link: "/shower-curtains" },
//     { name: "Beach Towels", link: "/beach-towel" },
//   ],
// };

// const categories = Object.keys(categoryComponents);

// const Products = () => {
//   const [activeCategory, setActiveCategory] = useState("All Products");
//   const [showHeader, setShowHeader] = useState(true);
//   const navigate = useNavigate();

//   const handleDropdownClick = (category, item) => {
//     setActiveCategory(category);
//     navigate(item.link);
//   };

//   // Hide header as soon as page starts scrolling
//   useEffect(() => {
//     const handleScroll = () => {
//       if (window.scrollY > 0) {
//         setShowHeader(false);
//       } else {
//         setShowHeader(true);
//       }
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <div className="products-page">
//       {showHeader && <Header />}

//       <section className="product-category-section">
//         <div className="product-category-menu sticky-menu">
//           {categories.map((category) => (
//             <div key={category} className="category-dropdown-wrapper">
//               <button
//                 className={`category-btn ${
//                   activeCategory === category ? "active" : ""
//                 }`}
//                 onClick={() => setActiveCategory(category)}
//               >
//                 {category}
//                 {categoryDropdowns[category].length > 0 && (
//                   <span className="dropdown-arrow">▾</span>
//                 )}
//               </button>

//               {categoryDropdowns[category].length > 0 && (
//                 <ul className="category-dropdown">
//                   {categoryDropdowns[category].map((item, index) => (
//                     <li
//                       key={index}
//                       className="dropdown-item"
//                       onClick={() => handleDropdownClick(category, item)}
//                     >
//                       {item.name}
//                     </li>
//                   ))}
//                 </ul>
//               )}
//             </div>
//           ))}
//         </div>

//         <div className="category-content">
//           {categoryComponents[activeCategory]}
//         </div>
//       </section>

//       <Footer />
//     </div>
//   );
// };

// export default Products;
