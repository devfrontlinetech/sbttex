import React, { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import { FaChevronDown } from "react-icons/fa";
import "../../../assets/css/page/megamenu-drawer.css";

const megaMenuItems = {
  "Living Hall": [
    { name: "Sofa Cloth", link: "/sofa-cloth" },
    { name: "Chair Cloth", link: "/chair-cloth" },
    { name: "Door Mat", link: "/door-mat" },
    { name: "Curtains", link: "/curtains" },
    { name: "Cushion Covers", link: "/cushion-covers" },
    { name: "Table Cloth", link: "/table-cloth" },
    { name: "Carpet / Rug", link: "/carpet-rug" },
  ],

  "Kitchen Linen": [
    { name: "Kitchen Towels", link: "/kitchen-towel" },
    { name: "Table Cloth", link: "/table-cloth" },
    { name: "Napkins", link: "/napkin" },
    { name: "Dish Towels", link: "/dish-towel" },
    { name: "Aprons", link: "/aprons" },
    { name: "Oven Mitts", link: "/oven-mitt" },
    { name: "Kitchen Rugs", link: "/kitchen-rugs-matts" },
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
    { name: "Beach Beds", link: "/beach-bed" },
  ],
};

const ProductMegaDrawer = ({ onClose }) => {
  const [active, setActive] = useState(null);

  const drawerRef = useRef(null);
  const previousFocusRef = useRef(null);

  /* ===== CLOSE DRAWER WITH FOCUS MANAGEMENT ===== */

  const handleClose = useCallback(() => {
    // Move focus out of the drawer before hiding it
    if (drawerRef.current?.contains(document.activeElement)) {
      document.activeElement.blur();
    }

    onClose?.();
  }, [onClose]);

  /* ===== SAVE PREVIOUS FOCUS AND KEYBOARD EVENT ===== */

  useEffect(() => {
    previousFocusRef.current = document.activeElement;

    // Focus the close button when the drawer opens
    const closeButton = drawerRef.current?.querySelector(".drawer-close");

    closeButton?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handleClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);

      // Restore focus to the element that opened the drawer
      const previousElement = previousFocusRef.current;

      if (
        previousElement instanceof HTMLElement &&
        previousElement.isConnected
      ) {
        previousElement.focus();
      }
    };
  }, [handleClose]);

  /* ===== CATEGORY ACCORDION ===== */

  const toggle = (cat) => {
    setActive((previous) => (previous === cat ? null : cat));
  };

  /* ===== RENDER ===== */

  return (
    <div className="drawer-overlay" onClick={handleClose}>
      <aside
        ref={drawerRef}
        className="product-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Products menu"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="drawer-header">
          <h3>Products</h3>

          <button
            type="button"
            onClick={handleClose}
            className="drawer-close"
            aria-label="Close products menu"
          >
            ✕
          </button>
        </div>

        {Object.keys(megaMenuItems).map((cat) => {
          const open = active === cat;

          return (
            <div key={cat} className="drawer-section">
              {/* CATEGORY BUTTON */}

              <button
                type="button"
                className={`drawer-accordion-btn ${open ? "open" : ""}`}
                onClick={() => toggle(cat)}
                aria-expanded={open}
              >
                {cat}

                <FaChevronDown className={open ? "rotate" : ""} />
              </button>

              {/* SUB ITEMS */}

              <div
                className={`drawer-accordion-body ${open ? "open" : ""}`}
                inert={!open}
              >
                {megaMenuItems[cat].map((sub) => (
                  <Link
                    key={sub.name}
                    to={sub.link}
                    onClick={handleClose}
                    className="drawer-sub-link" 
                  >
                    {sub.name}
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </aside>
    </div>
  );
};

export default ProductMegaDrawer;
