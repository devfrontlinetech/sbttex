import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FaLanguage } from "react-icons/fa";

import "../../../assets/css/page/translate.css";

const languages = [
  { code: "en", label: "English" },
  { code: "ta", label: "தமிழ்" },
  { code: "hi", label: "हिन्दी" },
];

const TranslateComponent = () => {
  const { i18n } = useTranslation();

  const wrapperRef = useRef(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [changingLanguage, setChangingLanguage] = useState("");

  const currentCode = (i18n.resolvedLanguage || i18n.language || "en").split(
    "-",
  )[0];

  const currentLanguage =
    languages.find((lang) => lang.code === currentCode) || languages[0];

  // Change website language
  const changeLanguage = async (language) => {
    if (changingLanguage) return;

    if (currentLanguage.code === language) {
      setMenuOpen(false);
      return;
    }

    setChangingLanguage(language);

    try {
      await i18n.changeLanguage(language);

      // Save selected language
      try {
        localStorage.setItem("selectedLanguage", language);
      } catch (storageError) {
        console.warn("Unable to save language preference:", storageError);
      }

      setMenuOpen(false);
    } catch (error) {
      console.error("Language change failed:", error);
    } finally {
      setChangingLanguage("");
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
    };
  }, []);

  // Close dropdown with Escape
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div className="translate-wrapper" ref={wrapperRef}>
      {/* LANGUAGE ICON */}

      <button
        type="button"
        className="translate-icon-btn"
        aria-label="Choose website language"
        aria-expanded={menuOpen}
        aria-haspopup="true"
        title="Change Language"
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        <FaLanguage />
      </button>

      {/* LANGUAGE DROPDOWN */}

      {menuOpen && (
        <div className="translate-language-menu">
          <div className="translate-menu-heading">Select Language</div>

          {languages.map((lang) => (
            <button
              key={lang.code}
              type="button"
              disabled={!!changingLanguage}
              className={
                currentLanguage.code === lang.code ? "active-language" : ""
              }
              onClick={() => changeLanguage(lang.code)}
            >
              <span>{lang.label}</span>

              {changingLanguage === lang.code && (
                <span className="translate-spinner" />
              )}

              {currentLanguage.code === lang.code && !changingLanguage && (
                <span className="translate-check">✓</span>
              )}
            </button>
          ))}

          {changingLanguage && (
            <p className="translate-loading">Changing language...</p>
          )}
        </div>
      )}
    </div>
  );
};

export default TranslateComponent;
