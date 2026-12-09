import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaSearch, FaShoppingCart } from "react-icons/fa";
import "../../../assets/css/layout/header.css";
import Logo from "../../../assets/img/logo.png";
import SearchDropdown from "../../pages/search-popup/search.jsx";

const navItems = [
  { label: "Home", link: "/" },
  { label: "About", link: "/about" },
  { label: "Product", link: "/products" },
  { label: "Certifications", link: "/certifications" },
  { label: "Contact", link: "/contact" },
];

const HeaderTwo = () => {
  const [scrolled, setScrolled] = useState(false);
  const [showSearch, setShowSearch] = useState(false); 
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`header header-two ${scrolled ? "header-scrolled" : ""}`}
      >
        <div className="header-container">
          {/* Logo */}
          <Link to="/" className="header-logo">
            <img src={Logo} alt="Logo" className="logo" />
          </Link>

          {/* Desktop Menu */}
          <nav className="header-two-nav">
            {navItems.map((item) => (
              <Link key={item.label} to={item.link}>
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Icons */}
          <div className="header-icons">
            <Link to="/track-order" className="btn-get-offer">
              Track Order
            </Link>

            <button className="icon-btn" onClick={() => setShowSearch(true)}>
              <FaSearch />
            </button>

            <button className="icon-btn">
              <FaShoppingCart />
            </button>

            {/* Animated Hamburger */}
            <button
              className={`hamburger ${menuOpen ? "open" : ""}`}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {/* Overlay */}
      <div
        className={`menu-overlay ${menuOpen ? "show" : ""}`}
        onClick={() => setMenuOpen(false)}
      />

      {/* Slide Menu */}
      <aside className={`side-menu ${menuOpen ? "open" : ""}`}>
        {navItems.map((item, index) => (
          <Link
            key={item.label}
            to={item.link}
            style={{ animationDelay: `${index * 0.08}s` }}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </Link>
        ))}
      </aside>

      {showSearch && <SearchDropdown onClose={() => setShowSearch(false)} />}
    </>
  );
};

export default HeaderTwo;
