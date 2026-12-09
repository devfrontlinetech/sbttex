import { useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";

import Header from "../../layouts/header/header.jsx";
import Footer from "../../layouts/footer/footer.jsx";

import "../../../assets/css/menu-pages/sofa.css";

import carpet1 from "../../../assets/img/landing/carpet-1.jpg";
import carpet2 from "../../../assets/img/landing/carpet-2.jpg";
import carpet3 from "../../../assets/img/landing/carpet-3.jpg";
import carpet4 from "../../../assets/img/landing/carpet-4.jpg";
import carpet5 from "../../../assets/img/landing/carpet-5.jpg";
import carpet6 from "../../../assets/img/landing/carpet-6.jpg";
import carpet7 from "../../../assets/img/landing/carpet-7.jpg";
import carpet8 from "../../../assets/img/landing/carpet-8.jpg";

const CarpetImages = [
  carpet1,
  carpet2,
  carpet3,
  carpet4,
  carpet5,
  carpet6,
  carpet7,
  carpet8,
];

const Carpet = () => {
  const { t } = useTranslation();

  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  /* Modal controls */
  const openModal = (index) => {
    setCurrentIndex(index);
    setIsOpen(true);
  };

  const closeModal = () => setIsOpen(false);

  const nextImage = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % CarpetImages.length);
  }, []);

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) =>
      prev === 0 ? CarpetImages.length - 1 : prev - 1,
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

      <section className="sofa-page">
        <div className="sofa-container">
          <h2 className="sofa-title">{t("carpet.title")}</h2>

          <p className="sofa-desc">{t("carpet.description")}</p>

          <div className="sofa-grid">
            {CarpetImages.map((img, index) => (
              <div
                key={index}
                className="sofa-card"
                role="button"
                tabIndex={0}
                onClick={() => openModal(index)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openModal(index);
                  }
                }}
                aria-label={t("carpet.viewImage", {
                  number: index + 1,
                })}
              >
                <img
                  src={img}
                  alt={t("carpet.imageAlt", {
                    number: index + 1,
                  })}
                />

                <div className="product-overlay">
                  <span className="product-title">{t("carpet.title")}</span>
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
          aria-label={t("carpet.modalTitle")}
          onClick={closeModal}
        >
          <button
            type="button"
            className="close-btn"
            onClick={closeModal}
            aria-label={t("carpet.close")}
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
            aria-label={t("carpet.previous")}
          >
            <FaChevronLeft />
          </button>

          <img
            src={CarpetImages[currentIndex]}
            className="modal-image"
            alt={t("carpet.previewAlt", {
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
            aria-label={t("carpet.next")}
          >
            <FaChevronRight />
          </button>
        </div>
      )}

      <Footer />
    </>
  );
};

export default Carpet;
