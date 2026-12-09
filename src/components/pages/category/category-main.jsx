import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../../assets/css/page/products.css";

const categoryDropdowns = {
  "Living Hall": [
    { name: "Sofa Cloth", link: "/sofa-cloth" },
    { name: "Chair Cloth", link: "/chair-cloth" },
    { name: "Door Mat", link: "/door-mat" },
    { name: "Curtains", link: "/curtains" },
    { name: "Cushion Covers", link: "/cushion-covers" },
    // { name: "Table Cloth", link: "/table-cloth" },
    { name: "Carpet / Rug", link: "/carpet-rug" },
  ],

  "Kitchen Linen": [
    { name: "Kitchen Towels", link: "/kitchen-towel" },
    { name: "Table Cloth", link: "/table-cloth" },
    { name: "Napkins", link: "/napkin" },
    { name: "Dish Towels / Tea Towels", link: "/dish-towel" },
    { name: "Aprons", link: "/aprons" },
    { name: "Oven Mitts / Pot Holders", link: "/oven-mitt" },
    { name: "Kitchen Rugs / Mats", link: "/kitchen-rugs-matts" },
  ],

  "Bed Linen": [
    { name: "Bedsheets", link: "/bed-sheets" },
    { name: "Pillow Covers", link: "/pillow-covers" },
    { name: "Duvets", link: "/duvets" },
    { name: "Blankets", link: "/blankets" },
    { name: "Mosquito Nets", link: "/mosquito-nets" },
  ],

  "Bath Linen": [
    { name: "Bath Towels", link: "/bath-towel" },
    { name: "Bath Mats", link: "/bath-mats" },
    { name: "Bathrobes", link: "/bath-robes" },
    { name: "Shower Curtains", link: "/shower-curtains" },
    { name: "Beach Towels", link: "/beach-towel" },
  ],
};

const categories = Object.keys(categoryDropdowns);

const CategoryMenu = () => {
  const [activeCategory, setActiveCategory] = useState("");
  const navigate = useNavigate();

  const handleDropdownClick = (category, item) => {
    setActiveCategory(category);
    navigate(item.link);
  };

  return (
    <div className="product-category-menu">
      {/* PRODUCT BUTTON LINK */}
      <button
        className="category-btn product-btn"
        onClick={() => navigate("/products")}
      >
        Product
      </button>

      {categories.map((category) => (
        <div key={category} className="category-dropdown-wrapper">
          <button
            className={`category-btn ${
              activeCategory === category ? "active" : ""
            }`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
            <span className="dropdown-arrow">▾</span>
          </button>

          <ul className="category-dropdown">
            {categoryDropdowns[category].map((item, index) => (
              <li
                key={index}
                className="dropdown-item"
                onClick={() => handleDropdownClick(category, item)}
              >
                {item.name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default CategoryMenu;
