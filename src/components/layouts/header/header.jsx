import React, { useState, useEffect, useCallback, useRef } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { FaSearch, FaChevronDown, FaChevronRight } from "react-icons/fa";

import { FiMoon, FiSun } from "react-icons/fi";

import { useTheme } from "../../context/theme-context.jsx";
import TranslateComponent from "../../pages/common/translate.jsx";

import "../../../assets/css/layout/header.css";

import LightLogo from "../../../assets/img/logo/sbt-light-logo.png";
import DarkLogo from "../../../assets/img/logo/sbt-dark-logo.png";

import SearchDropdown from "../../pages/search-popup/search.jsx";

/* ================= NAVIGATION ITEMS ================= */

const navItems = [
  { key: "home", link: "/" },
  { key: "about", link: "/about" },
  { key: "product", link: "/products" },
  { key: "infrastructure", link: "/infrastructure" },
  { key: "certifications", link: "/certifications" },
  { key: "contact", link: "/contact" },
];

/* ================= PRODUCT MEGA MENU ================= */

const megaMenuItems = [
  {
    key: "livingHall",
    items: [
      { key: "sofaCloth", link: "/sofa-cloth" },
      { key: "chairCloth", link: "/chair-cloth" },
      { key: "doorMat", link: "/door-mat" },
      { key: "curtains", link: "/curtains" },
      { key: "cushionCovers", link: "/cushion-covers" },
      { key: "carpetRug", link: "/carpet-rug" },
    ],
  },
  {
    key: "kitchenLinen",
    items: [
      { key: "kitchenTowels", link: "/kitchen-towel" },
      { key: "tableCloth", link: "/table-cloth" },
      { key: "napkins", link: "/napkin" },
      { key: "dishTowels", link: "/dish-towel" },
      { key: "aprons", link: "/aprons" },
      { key: "ovenMitts", link: "/oven-mitt" },
      { key: "doubleMitts", link: "/double-mitten" },
      { key: "kitchenRugs", link: "/kitchen-rugs-matts" },
    ],
  },
  {
    key: "bedLinen",
    items: [
      { key: "bedsheets", link: "/bed-sheets" },
      { key: "pillowCovers", link: "/pillow-covers" },
      { key: "duvets", link: "/duvets" },
      { key: "blankets", link: "/blankets" },
      { key: "mosquitoNets", link: "/mosquito-nets" },
    ],
  },
  {
    key: "bathLinen",
    items: [
      { key: "bathTowels", link: "/bath-towel" },
      { key: "bathMats", link: "/bath-mats" },
      { key: "bathrobes", link: "/bath-robes" },
      { key: "showerCurtains", link: "/shower-curtains" },
      { key: "beachTowels", link: "/beach-towel" },
      { key: "beachBeds", link: "/beach-bed" },
    ],
  },
];

/* ================= HEADER COMPONENT ================= */

const Header = () => {
  const { t } = useTranslation();

  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMegaDrawer, setMobileMegaDrawer] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);

  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  /* ================= FOCUS REFERENCES ================= */

  const hamburgerRef = useRef(null);
  const mainMenuRef = useRef(null);
  const mainMenuCloseRef = useRef(null);
  const productDrawerRef = useRef(null);
  const productDrawerCloseRef = useRef(null);

  /* ================= SCROLL EFFECT ================= */

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* ================= DRAWER INERT MANAGEMENT ================= */

  useEffect(() => {
    if (mainMenuRef.current) {
      mainMenuRef.current.inert = !menuOpen;
    }

    if (productDrawerRef.current) {
      productDrawerRef.current.inert = !mobileMegaDrawer;
    }
  }, [menuOpen, mobileMegaDrawer]);

  /* ================= FOCUS MANAGEMENT ================= */

  useEffect(() => {
    if (menuOpen) {
      mainMenuCloseRef.current?.focus();
    }

    if (mobileMegaDrawer) {
      productDrawerCloseRef.current?.focus();
    }
  }, [menuOpen, mobileMegaDrawer]);

  /* ================= BODY SCROLL LOCK ================= */

  useEffect(() => {
    const isMenuActive = menuOpen || mobileMegaDrawer;

    if (isMenuActive) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, mobileMegaDrawer]);

  /* ================= CLOSE ALL MOBILE MENUS ================= */

  const closeAllMenus = useCallback(() => {
    // Move focus outside the drawer before hiding it.
    if (menuOpen || mobileMegaDrawer) {
      hamburgerRef.current?.focus();
    }

    setMenuOpen(false);
    setMobileMegaDrawer(false);
    setActiveCategory(null);
  }, [menuOpen, mobileMegaDrawer]);

  /* ================= OPEN PRODUCT DRAWER ================= */

  const openProductDrawer = () => {
    hamburgerRef.current?.focus();

    setMenuOpen(false);
    setActiveCategory(null);
    setMobileMegaDrawer(true);
  };

  /* ================= BACK TO MAIN MENU ================= */

  const backToMainMenu = () => {
    hamburgerRef.current?.focus();

    setMobileMegaDrawer(false);
    setActiveCategory(null);
    setMenuOpen(true);
  };

  /* ================= HAMBURGER TOGGLE ================= */

  const toggleMobileMenu = () => {
    if (menuOpen || mobileMegaDrawer) {
      closeAllMenus();
    } else {
      setMenuOpen(true);
    }
  };

  /* ================= ESCAPE KEY ================= */

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key !== "Escape") return;

      if (searchOpen) {
        setSearchOpen(false);
      } else if (mobileMegaDrawer || menuOpen) {
        closeAllMenus();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [searchOpen, mobileMegaDrawer, menuOpen, closeAllMenus]);

  /* ================= NAVIGATION HANDLER ================= */

  const handleNavigation = () => {
    closeAllMenus();
    setMegaMenuOpen(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /* ================= RENDER ================= */

  return (
    <>
      {/* ================= HEADER ================= */}

      <header className={`header ${scrolled ? "header-scrolled" : ""}`}>
        <div className="header-container">
          {/* LOGO */}

          <div className="header-logo">
            <Link to="/" onClick={handleNavigation}>
              <img
                src={isDark ? DarkLogo : LightLogo}
                alt="SBT Textiles"
                className="logo"
              />
            </Link>
          </div>

          {/* DESKTOP NAVIGATION */}

          <nav className="header-nav">
            {navItems.map((item) =>
              item.key === "product" ? (
                <div
                  key={item.key}
                  className="nav-item mega-menu-wrapper"
                  onMouseEnter={() => {
                    if (window.innerWidth > 1024) {
                      setMegaMenuOpen(true);
                    }
                  }}
                  onMouseLeave={() => {
                    if (window.innerWidth > 1024) {
                      setMegaMenuOpen(false);
                    }
                  }}
                >
                  <Link
                    to="/products"
                    className="product-link"
                    onClick={() => setMegaMenuOpen(false)}
                  >
                    {t("header.product")}

                    <FaChevronDown
                      className={`dropdown-icon ${
                        megaMenuOpen ? "rotate" : ""
                      }`}
                    />
                  </Link>

                  {/* DESKTOP MEGA MENU */}

                  <div className={`mega-menu ${megaMenuOpen ? "open" : ""}`}>
                    {megaMenuItems.map((category) => (
                      <div key={category.key} className="mega-menu-column">
                        <h4>{t(`header.${category.key}`)}</h4>

                        <ul>
                          {category.items.map((sub, index) => (
                            <li key={`${category.key}-${sub.key}-${index}`}>
                              <Link to={sub.link} onClick={handleNavigation}>
                                {t(`header.${sub.key}`)}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <Link key={item.key} to={item.link} onClick={handleNavigation}>
                  {t(`header.${item.key}`)}
                </Link>
              ),
            )}
          </nav>

          {/* HEADER ACTIONS */}

          <div className="header-icons">
            {/* LANGUAGE SWITCHER */}

            <TranslateComponent />

            {/* SEARCH */}

            <button
              type="button"
              className="icon-btn"
              onClick={() => setSearchOpen(true)}
              aria-label={t("header.openSearch")}
              title={t("header.search")}
            >
              <FaSearch />
            </button>

            {/* THEME TOGGLE */}

            <button
              type="button"
              className="icon-btn theme-toggle"
              onClick={toggleTheme}
              aria-label={
                isDark ? t("header.switchToLight") : t("header.switchToDark")
              }
              title={
                isDark ? t("header.switchToLight") : t("header.switchToDark")
              }
            >
              {isDark ? <FiSun /> : <FiMoon />}
            </button>

            {/* GET ORDER */}

            <Link
              to="/contact"
              className="get-order-btn"
              onClick={handleNavigation}
            >
              {t("header.getOrder")}
              <FaChevronRight />
            </Link>

            {/* MOBILE HAMBURGER */}

            <button
              ref={hamburgerRef}
              type="button"
              className={`hamburger ${
                menuOpen || mobileMegaDrawer ? "open" : ""
              }`}
              onClick={toggleMobileMenu}
              aria-label={
                menuOpen || mobileMegaDrawer
                  ? t("header.closeMenu")
                  : t("header.openMenu")
              }
              aria-expanded={menuOpen || mobileMegaDrawer}
              aria-controls="mobile-main-menu"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {/* ================= MOBILE OVERLAY ================= */}

      <div
        className={`menu-overlay ${menuOpen || mobileMegaDrawer ? "show" : ""}`}
        onClick={closeAllMenus}
        aria-hidden="true"
      />

      {/* ================= MOBILE MAIN MENU ================= */}

      <aside
        id="mobile-main-menu"
        ref={mainMenuRef}
        className={`side-menu ${menuOpen ? "open" : ""}`}
        aria-hidden={!menuOpen}
        aria-label={t("header.mobileNavigation")}
      >
        {/* MOBILE MENU HEADER */}

        <div className="mobile-menu-header">
          <Link to="/" onClick={handleNavigation} className="mobile-menu-logo">
            <img src={isDark ? DarkLogo : LightLogo} alt="SBT Textiles" />
          </Link>

          <button
            ref={mainMenuCloseRef}
            type="button"
            className="mobile-close-btn"
            onClick={closeAllMenus}
            aria-label={t("header.closeMenu")}
          >
            ×
          </button>
        </div>

        {/* MOBILE NAVIGATION LINKS */}

        {navItems.map((item, index) =>
          item.key === "product" ? (
            <button
              type="button"
              key={item.key}
              className="side-link"
              style={{
                animationDelay: `${index * 0.08}s`,
              }}
              onClick={openProductDrawer}
              aria-label={t("header.openProductCategories")}
            >
              {t("header.product")}
              <FaChevronRight />
            </button>
          ) : (
            <Link
              key={item.key}
              to={item.link}
              style={{
                animationDelay: `${index * 0.08}s`,
              }}
              onClick={handleNavigation}
            >
              {t(`header.${item.key}`)}
            </Link>
          ),
        )}

        {/* MOBILE THEME TOGGLE */}

        {/*
        <button
          type="button"
          className="mobile-theme-btn"
          onClick={toggleTheme}
          aria-label="Toggle theme"
        >
          {isDark ? <FiSun /> : <FiMoon />}
          {isDark ? "Light Mode" : "Dark Mode"}
        </button>
        */}

        {/* MOBILE GET ORDER */}

        <Link
          to="/contact"
          className="mobile-order-btn"
          onClick={handleNavigation}
        >
          {t("header.getOrder")}
          <FaChevronRight />
        </Link>
      </aside>

      {/* ===== MOBILE PRODUCT DRAWER ===== */}

      <aside
        ref={productDrawerRef}
        className={`mega-drawer ${mobileMegaDrawer ? "open" : ""}`}
        aria-hidden={!mobileMegaDrawer}
        aria-label={t("header.mobileProductCategories")}
      >
        {/* PRODUCT DRAWER HEADER */}

        <div className="mega-drawer-header">
          {/* LOGO LEFT */}

          <Link to="/" className="mega-drawer-logo" onClick={handleNavigation}>
            <img src={isDark ? DarkLogo : LightLogo} alt="SBT Textiles" />
          </Link>

          {/* CLOSE BUTTON */}

          <button
            ref={productDrawerCloseRef}
            type="button"
            className="mobile-close-btn"
            onClick={closeAllMenus}
            aria-label={t("header.closeProductMenu")}
          >
            ×
          </button>

          {/* BACK BUTTON */}

          <button type="button" className="back-btn" onClick={backToMainMenu}>
            <FaChevronRight className="back-arrow" />
            {t("header.back")}
          </button>
        </div>

        {/* PRODUCT CATEGORIES */}

        <ul className="drawer-list">
          {megaMenuItems.map((category) => {
            const isOpen = activeCategory === category.key;

            return (
              <li key={category.key} className="drawer-accordion-item">
                <button
                  type="button"
                  className={`drawer-item ${isOpen ? "active" : ""}`}
                  onClick={() => {
                    setActiveCategory(isOpen ? null : category.key);
                  }}
                  aria-expanded={isOpen}
                >
                  {t(`header.${category.key}`)}

                  <FaChevronDown className={isOpen ? "rotate" : ""} />
                </button>

                <div
                  className={`drawer-sub-accordion ${isOpen ? "open" : ""}`}
                  aria-hidden={!isOpen}
                >
                  {category.items.map((sub, index) => (
                    <Link
                      key={`${category.key}-${sub.key}-${index}`}
                      to={sub.link}
                      className="drawer-subitem"
                      onClick={handleNavigation}
                    >
                      {t(`header.${sub.key}`)}
                    </Link>
                  ))}
                </div>
              </li>
            );
          })}
        </ul>
      </aside>

      {/* ===== SEARCH POPUP ===== */}

      {searchOpen && <SearchDropdown onClose={() => setSearchOpen(false)} />}
    </>
  );
};

export default Header;
