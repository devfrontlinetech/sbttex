import React, {
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback,
} from "react";

import { useTranslation } from "react-i18next";
import { FaTimes, FaSearch, FaArrowRight } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

import "../../../assets/css/page/search.css";

const products = [
  { key: 0, link: "/sofa-cloth" },
  { key: 1, link: "/chair-cloth" },
  { key: 2, link: "/door-mat" },
  { key: 3, link: "/curtains" },
  { key: 4, link: "/cushion-covers" },
  { key: 5, link: "/table-cloth" },
  { key: 6, link: "/carpet-rug" },
  { key: 7, link: "/living-linen" },
  { key: 8, link: "/kitchen-towel" },
  { key: 9, link: "/napkin" },
  { key: 10, link: "/dish-towel" },
  { key: 11, link: "/aprons" },
  { key: 12, link: "/oven-mitt" },
  { key: 13, link: "/kitchen-rugs-matts" },
  { key: 14, link: "/bed-sheets" },
  { key: 15, link: "/pillow-covers" },
  { key: 16, link: "/duvets" },
  { key: 17, link: "/blankets" },
  { key: 18, link: "/mosquito-nets" },
  { key: 19, link: "/bath-towel" },
  { key: 20, link: "/bath-mats" },
  { key: 21, link: "/bath-robes" },
  { key: 22, link: "/shower-curtains" },
  { key: 23, link: "/beach-towel" },
  { key: 24, link: "/beach-bed" },
];

const SearchDropdown = ({ onClose }) => {
  const { t } = useTranslation();

  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);

  const inputRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  const navigate = useNavigate();

  // TRANSLATED PRODUCTS

  const translatedProducts = t("search.products", {
    returnObjects: true,
  });

  const translatedPopular = t("search.popular", {
    returnObjects: true,
  });

  const productList = useMemo(() => {
    return products.map((item) => ({
      ...item,
      name: Array.isArray(translatedProducts)
        ? translatedProducts[item.key] || ""
        : "",
    }));
  }, [translatedProducts]);

  const popularSearches = useMemo(() => {
    return Array.isArray(translatedPopular) ? translatedPopular : [];
  }, [translatedPopular]);

  // SEARCH FILTER

  const filteredItems = useMemo(() => {
    const searchTerm = query.trim().toLocaleLowerCase();

    if (!searchTerm) return [];

    return productList.filter((item) =>
      item.name.toLocaleLowerCase().includes(searchTerm),
    );
  }, [query, productList]);

  // CLOSE SEARCH

  const closeSearch = useCallback(() => {
    onClose?.();
  }, [onClose]);

  // FOCUS MANAGEMENT & SCROLL LOCK

  useEffect(() => {
    previousFocusRef.current = document.activeElement;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const focusTimer = requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeSearch();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      cancelAnimationFrame(focusTimer);

      document.body.style.overflow = previousOverflow;

      document.removeEventListener("keydown", handleEscape);

      if (previousFocusRef.current?.isConnected) {
        previousFocusRef.current.focus();
      }
    };
  }, [closeSearch]);

  // RESET ACTIVE INDEX

  useEffect(() => {
    setActiveIndex(-1);
  }, [query]);

  // OPEN PRODUCT

  const openProduct = useCallback(
    (item) => {
      if (!item) return;

      closeSearch();
      navigate(item.link);
    },
    [closeSearch, navigate],
  );

  // KEYBOARD NAVIGATION

  const handleKeyDown = (event) => {
    if (!filteredItems.length) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();

      setActiveIndex((current) =>
        current < filteredItems.length - 1 ? current + 1 : 0,
      );
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();

      setActiveIndex((current) =>
        current > 0 ? current - 1 : filteredItems.length - 1,
      );
    }

    if (event.key === "Enter" && activeIndex >= 0) {
      event.preventDefault();
      openProduct(filteredItems[activeIndex]);
    }
  };

  // OVERLAY CLICK

  const handleOverlayClick = (event) => {
    if (event.target === event.currentTarget) {
      closeSearch();
    }
  };

  // RENDER

  return (
    <div className="search-overlay" onMouseDown={handleOverlayClick}>
      <div
        className="search-box animate"
        role="dialog"
        aria-modal="true" 
        aria-label={t("search.dialogLabel")}
        aria-describedby="search-description"
      >
        <div className="search-glass-reflection" />

        {/* Close Button */}
        <button
          ref={closeButtonRef}
          type="button"
          className="search-close-btn"
          onClick={closeSearch}
          aria-label={t("search.close")}
        >
          <FaTimes aria-hidden="true" />
        </button>

        {/* Heading */}
        <div className="search-heading">
          <h3>{t("search.heading")}</h3>

          <p id="search-description">{t("search.description")}</p>
        </div>

        {/* Search Input */}
        <div className="search-input-wrapper">
          <FaSearch className="search-icon" aria-hidden="true" />

          <input
            ref={inputRef}
            className="search-input"
            type="search"
            placeholder={t("search.placeholder")}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleKeyDown}
            autoComplete="off"
            aria-label={t("search.dialogLabel")}
            aria-controls="search-results"
            aria-autocomplete="list"
            aria-activedescendant={
              activeIndex >= 0 ? `search-result-${activeIndex}` : undefined
            }
          />

          {query && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              aria-label={t("search.clear")}
            >
              <FaTimes aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Search Results */}
        {query.trim() ? (
          <div className="search-results-container">
            <div className="search-result-heading">
              <span>{t("search.resultsHeading")}</span>

              <span>
                {filteredItems.length} {t("search.found")}
              </span>
            </div>

            <ul
              className="results"
              id="search-results"
              role="listbox"
              aria-label={t("search.resultsHeading")}
            >
              {filteredItems.length > 0 ? (
                filteredItems.map((item, index) => (
                  <li
                    key={item.link}
                    id={`search-result-${index}`}
                    role="option"
                    aria-selected={activeIndex === index}
                  >
                    <Link
                      to={item.link}
                      className={`search-link ${
                        activeIndex === index ? "selected" : ""
                      }`}
                      onClick={closeSearch}
                      onMouseEnter={() => setActiveIndex(index)}
                    >
                      <span>{item.name}</span>

                      <span className="search-arrow" aria-hidden="true">
                        <FaArrowRight />
                      </span>
                    </Link>
                  </li>
                ))
              ) : (
                <li className="no-result">
                  <span>{t("search.noResults")}</span>

                  <small>{t("search.noResultsHint")}</small>
                </li>
              )}
            </ul>
          </div>
        ) : (
          /* Popular Searches */
          <div className="search-suggestions">
            <span className="suggestion-label">
              {t("search.popularSearches")}
            </span>

            <div className="suggestion-tags">
              {popularSearches.map((item) => (
                <button
                  type="button"
                  key={item}
                  onClick={() => {
                    setQuery(item);
                    inputRef.current?.focus();
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchDropdown;
