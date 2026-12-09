import React, { useState, useEffect, useRef, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";

import {
  FaHome,
  FaBoxOpen,
  FaPhone,
  FaInfoCircle,
  FaSearch,
} from "react-icons/fa";

import ProductMegaDrawer from "../../pages/common/megamenu.jsx";
import SearchDropdown from "../../pages/search-popup/search.jsx";

import "../../../assets/css/page/bottom-nav.css";

const BottomNav = () => {
  const { pathname } = useLocation();

  const [showProducts, setShowProducts] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  const [indicator, setIndicator] = useState({
    left: 0,
    width: 0,
  });

  const navRef = useRef(null);
  const itemRefs = useRef([]);

  const items = [
    { label: "Home", to: "/", icon: <FaHome /> },
    { label: "Products", to: "/products", icon: <FaBoxOpen /> },
    { label: "Search", action: "search", icon: <FaSearch /> },
    { label: "About", to: "/about", icon: <FaInfoCircle /> },
    { label: "Contact", to: "/contact", icon: <FaPhone /> },
  ];

  const activeIndex = items.findIndex((item) => {
    if (item.action === "search") return showSearch;

    if (item.to === "/") return pathname === "/";

    return pathname === item.to || pathname.startsWith(`${item.to}/`);
  });

  const moveIndicator = useCallback(() => {
    const nav = navRef.current;
    const activeItem = itemRefs.current[activeIndex];

    if (!nav || !activeItem || activeIndex === -1) return;

    const navRect = nav.getBoundingClientRect();
    const itemRect = activeItem.getBoundingClientRect();

    setIndicator({
      left: itemRect.left - navRect.left,
      width: itemRect.width,
    });
  }, [activeIndex]);

  useEffect(() => {
    moveIndicator();

    window.addEventListener("resize", moveIndicator);

    return () => {
      window.removeEventListener("resize", moveIndicator);
    };
  }, [moveIndicator]);

  const closeAll = () => {
    setShowProducts(false);
    setShowSearch(false);
  };

  const openSearch = () => {
    setShowProducts(false);
    setShowSearch(true);
  };

  const openProducts = () => {
    setShowSearch(false);
    setShowProducts(true);
  };

  return (
    <>
      <nav ref={navRef} className="pwa-bottom-nav" aria-label="Main navigation">
        {activeIndex !== -1 && (
          <div
            className="pwa-sliding-indicator"
            style={{
              width: `${indicator.width}px`,
              transform: `translateX(${indicator.left}px)`,
            }}
          />
        )}

        <div className="pwa-glass-highlight" />

        {items.map((item, index) => {
          const active = activeIndex === index;

          const content = (
            <>
              <span className="icon">{item.icon}</span>
              <span className="label">{item.label}</span>
            </>
          );

          if (item.action === "search") {
            return (
              <button
                key={item.label}
                ref={(el) => (itemRefs.current[index] = el)}
                type="button"
                className={`pwa-nav-item ${active ? "active" : ""}`}
                onClick={openSearch}
                aria-label="Open search"
                aria-expanded={showSearch}
              >
                {content}
              </button>
            );
          }

          if (item.to === "/products") {
            return (
              <button
                key={item.label}
                ref={(el) => (itemRefs.current[index] = el)}
                type="button"
                className={`pwa-nav-item ${
                  pathname.startsWith("/products") || showProducts
                    ? "active"
                    : ""
                }`}
                onClick={openProducts}
                aria-label="Open products menu"
                aria-expanded={showProducts}
              >
                {content}
              </button>
            );
          }

          return (
            <Link
              key={item.label}
              ref={(el) => (itemRefs.current[index] = el)}
              to={item.to}
              aria-current={active ? "page" : undefined}
              className={`pwa-nav-item ${active ? "active" : ""}`}
              onClick={() => {
                closeAll();

                if (item.to === "/") {
                  window.scrollTo({
                    top: 0,
                    behavior: "smooth",
                  });
                }
              }}
            >
              {content}
            </Link>
          );
        })}
      </nav>

      {showProducts && (
        <ProductMegaDrawer onClose={() => setShowProducts(false)} />
      )}

      {showSearch && <SearchDropdown onClose={() => setShowSearch(false)} />}
    </>
  );
};

export default BottomNav;
