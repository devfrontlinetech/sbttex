import { useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";

import Header from "../../layouts/header/header.jsx";
import Footer from "../../layouts/footer/footer.jsx";
import "../../../assets/css/menu-pages/bath-area.css";

import robe1 from "../../../assets/img/bath/robe-1.jpg";
import robe2 from "../../../assets/img/bath/robe-2.jpg";
import robe3 from "../../../assets/img/bath/robe-3.jpg";
import robe4 from "../../../assets/img/bath/robe-2.jpg";
import robe5 from "../../../assets/img/bath/robe-5.jpg";
import robe6 from "../../../assets/img/bath/robe-6.jpg";
import robe7 from "../../../assets/img/bath/robe-1.jpg";
import robe8 from "../../../assets/img/bath/robe-8.jpg";

const bathRobesImages = [
  robe1,
  robe2,
  robe3,
  robe4,
  robe5,
  robe6,
  robe7,
  robe8,
];

const BathRobes = () => {
  const { t } = useTranslation();

  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  /* Open modal */
  const openModal = (index) => {
    setCurrentIndex(index);
    setIsOpen(true);
  };

  /* Close modal */
  const closeModal = () => setIsOpen(false);

  /* Next / Previous */
  const nextImage = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % bathRobesImages.length);
  }, []);

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) =>
      prev === 0 ? bathRobesImages.length - 1 : prev - 1,
    );
  }, []);

  /* Keyboard navigation */
  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };

    window.addEventListener("keydown", handleKey);

    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, nextImage, prevImage]);

  return (
    <>
      <Header />

      {/* Bath Robes Page */}
      <section className="bath-area-page">
        <div className="bath-area-container">
          <h2 className="bath-area-title">{t("bathRobes.title")}</h2>

          <p className="bath-area-desc">{t("bathRobes.description")}</p>

          <div className="bath-area-grid">
            {bathRobesImages.map((img, index) => (
              <div
                key={index}
                className="bath-area-card"
                role="button"
                tabIndex={0}
                onClick={() => openModal(index)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openModal(index);
                  }
                }}
                aria-label={t("bathRobes.viewImage", {
                  number: index + 1,
                })}
              >
                <img
                  src={img}
                  alt={t("bathRobes.imageAlt", {
                    number: index + 1,
                  })}
                />

                {/* Hover overlay */}
                <div className="product-overlay">
                  <span className="product-title">{t("bathRobes.title")}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IMAGE MODAL */}
      {isOpen && (
        <div
          className="image-modal"
          role="dialog"
          aria-modal="true"
          aria-label={t("bathRobes.modalTitle")}
          onClick={closeModal}
        >
          <button
            type="button"
            className="close-btn"
            onClick={closeModal}
            aria-label={t("bathRobes.close")}
          >
            <FaTimes />
          </button>

          <button
            type="button"
            className="nav-btn prev"
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
            aria-label={t("bathRobes.previous")}
          >
            <FaChevronLeft />
          </button>

          <img
            src={bathRobesImages[currentIndex]}
            className="modal-image"
            alt={t("bathRobes.previewAlt", {
              number: currentIndex + 1,
            })}
            onClick={(e) => e.stopPropagation()}
          />

          <button
            type="button"
            className="nav-btn next"
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            aria-label={t("bathRobes.next")}
          >
            <FaChevronRight />
          </button>
        </div>
      )}

      <Footer />
    </>
  );
};

export default BathRobes;
