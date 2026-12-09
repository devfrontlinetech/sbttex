import { useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";

import Header from "../../layouts/header/header.jsx";
import Footer from "../../layouts/footer/footer.jsx";

import "../../../assets/css/menu-pages/sofa.css";

/* Door Mat Images */
import doorMat1 from "../../../assets/img/landing/doormat-1.jpg";
import doorMat2 from "../../../assets/img/landing/doormat-2.jpg";
import doorMat3 from "../../../assets/img/landing/doormat-3.jpg";
import doorMat4 from "../../../assets/img/landing/doormat-4.jpg";
import doorMat5 from "../../../assets/img/landing/doormat-5.jpg";
import doorMat6 from "../../../assets/img/landing/doormat-6.jpg";
import doorMat7 from "../../../assets/img/landing/doormat-7.jpg";
import doorMat8 from "../../../assets/img/landing/doormat-8.jpg";

const doorMatImages = [
  doorMat1,
  doorMat2,
  doorMat3,
  doorMat4,
  doorMat5,
  doorMat6,
  doorMat7,
  doorMat8,
];

const DoorMat = () => {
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
    setCurrentIndex((prev) => (prev + 1) % doorMatImages.length);
  }, []);

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) =>
      prev === 0 ? doorMatImages.length - 1 : prev - 1,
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
          <h2 className="sofa-title">{t("doorMat.title")}</h2>

          <p className="sofa-desc">{t("doorMat.description")}</p>

          <div className="sofa-grid">
            {doorMatImages.map((img, index) => (
              <div
                key={index}
                className="sofa-card"
                onClick={() => openModal(index)}
                role="button"
                tabIndex={0}
                aria-label={t("doorMat.viewImage", {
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
                  alt={t("doorMat.imageAlt", {
                    number: index + 1,
                  })}
                />

                {/* Hover Overlay */}
                <div className="product-overlay">
                  <span className="product-title">{t("doorMat.title")}</span>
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
          aria-label={t("doorMat.modalTitle")}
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
            aria-label={t("doorMat.close")}
          >
            <FaTimes />
          </button>

          <button
            type="button"
            className="nav-btn prev"
            onClick={prevImage}
            aria-label={t("doorMat.previous")}
          >
            <FaChevronLeft />
          </button>

          <img
            src={doorMatImages[currentIndex]}
            className="modal-image"
            alt={t("doorMat.previewAlt", {
              number: currentIndex + 1,
            })}
          />

          <button
            type="button"
            className="nav-btn next" 
            onClick={nextImage}
            aria-label={t("doorMat.next")}
          >
            <FaChevronRight />
          </button>
        </div>
      )}

      <Footer />
    </>
  );
};

export default DoorMat;
