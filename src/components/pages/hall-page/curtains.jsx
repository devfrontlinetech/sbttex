import { useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";

import Header from "../../layouts/header/header.jsx";
import Footer from "../../layouts/footer/footer.jsx";

import "../../../assets/css/menu-pages/sofa.css";

/* Curtain Images */
import curtain1 from "../../../assets/img/landing/curtain-1.jpg";
import curtain2 from "../../../assets/img/landing/curtain-2.jpg";
import curtain3 from "../../../assets/img/landing/curtain-3.jpg";
import curtain4 from "../../../assets/img/landing/curtain-4.jpg";
import curtain5 from "../../../assets/img/landing/curtain-5.jpg";
import curtain6 from "../../../assets/img/landing/curtain-6.jpg";
import curtain7 from "../../../assets/img/landing/curtain-7.jpg";
import curtain8 from "../../../assets/img/landing/curtain-8.jpg";

const curtainImages = [
  curtain1,
  curtain2,
  curtain3,
  curtain4,
  curtain5,
  curtain6,
  curtain7,
  curtain8,
];

const Curtains = () => {
  const { t } = useTranslation();

  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  /* Modal controls */
  const openModal = (index) => {
    setCurrentIndex(index);
    setIsOpen(true);
  };

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  const nextImage = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % curtainImages.length);
  }, []);

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) =>
      prev === 0 ? curtainImages.length - 1 : prev - 1,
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
  }, [isOpen, closeModal, nextImage, prevImage]);

  return (
    <>
      <Header />

      <section className="sofa-page">
        <div className="sofa-container">
          <h2 className="sofa-title">{t("curtains.title")}</h2>

          <p className="sofa-desc">{t("curtains.description")}</p>

          <div className="sofa-grid">
            {curtainImages.map((img, index) => (
              <div
                key={index}
                className="sofa-card"
                onClick={() => openModal(index)}
                role="button"
                tabIndex={0}
                aria-label={t("curtains.viewImage", {
                  number: index + 1,
                })}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openModal(index);
                  }
                }}
              >
                <img
                  src={img}
                  alt={t("curtains.imageAlt", {
                    number: index + 1,
                  })}
                />

                <div className="product-overlay">
                  <span className="product-title">{t("curtains.title")}</span>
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
          aria-label={t("curtains.modalTitle")}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              closeModal();
            }
          }}
        >
          <button
            type="button"
            className="close-btn"
            onClick={closeModal}
            aria-label={t("curtains.close")}
          >
            <FaTimes />
          </button>

          <button
            type="button"
            className="nav-btn prev"
            onClick={prevImage}
            aria-label={t("curtains.previous")}
          >
            <FaChevronLeft />
          </button>

          <img
            src={curtainImages[currentIndex]}
            className="modal-image"
            alt={t("curtains.previewAlt", {
              number: currentIndex + 1,
            })}
          />

          <button
            type="button"
            className="nav-btn next"
            onClick={nextImage}
            aria-label={t("curtains.next")}
          >
            <FaChevronRight />
          </button>
        </div>
      )}

      <Footer />
    </>
  );
};

export default Curtains;
