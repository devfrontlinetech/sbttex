import { useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";

import Header from "../../layouts/header/header.jsx";
import Footer from "../../layouts/footer/footer.jsx";

import "../../../assets/css/menu-pages/sofa.css";

import cushion1 from "../../../assets/img/landing/cushion-1.jpg";
import cushion2 from "../../../assets/img/landing/cushion-2.jpg";
import cushion3 from "../../../assets/img/landing/cushion-3.jpg";
import cushion4 from "../../../assets/img/landing/cushion-4.jpg";
import cushion5 from "../../../assets/img/landing/cushion-5.jpg";
import cushion6 from "../../../assets/img/landing/cushion-6.jpg";
import cushion7 from "../../../assets/img/landing/cushion-7.jpg";
import cushion8 from "../../../assets/img/landing/cushion-8.jpg";

const CushionCoverImages = [
  cushion1,
  cushion2,
  cushion3,
  cushion4,
  cushion5,
  cushion6,
  cushion7,
  cushion8,
];

const CushionCover = () => {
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
    setCurrentIndex((prev) => (prev + 1) % CushionCoverImages.length);
  }, []);

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) =>
      prev === 0 ? CushionCoverImages.length - 1 : prev - 1,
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
          <h2 className="sofa-title">{t("cushionCover.title")}</h2>

          <p className="sofa-desc">{t("cushionCover.description")}</p>

          <div className="sofa-grid">
            {CushionCoverImages.map((img, index) => (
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
                aria-label={t("cushionCover.viewImage", {
                  number: index + 1,
                })}
              >
                <img
                  src={img}
                  alt={t("cushionCover.imageAlt", {
                    number: index + 1,
                  })}
                />

                <div className="product-overlay">
                  <span className="product-title">
                    {t("cushionCover.title")}
                  </span>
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
          aria-label={t("cushionCover.modalTitle")}
          onClick={closeModal}
        >
          <button
            type="button"
            className="close-btn"
            onClick={closeModal}
            aria-label={t("cushionCover.close")}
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
            aria-label={t("cushionCover.previous")}
          >
            <FaChevronLeft />
          </button>

          <img
            src={CushionCoverImages[currentIndex]}
            className="modal-image"
            alt={t("cushionCover.previewAlt", {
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
            aria-label={t("cushionCover.next")}
          >
            <FaChevronRight />
          </button>
        </div>
      )}

      <Footer />
    </>
  );
};

export default CushionCover;
