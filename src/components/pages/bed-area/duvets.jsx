
import { useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";

import Header from "../../layouts/header/header.jsx";
import Footer from "../../layouts/footer/footer.jsx";
import "../../../assets/css/menu-pages/bed-area.css";

/* ================= Duvet Images ================= */
import duvet1 from "../../../assets/img/bed/duvet-1.jpg";
import duvet2 from "../../../assets/img/bed/duvet-2.jpg";
import duvet3 from "../../../assets/img/bed/duvet-3.jpg";
import duvet4 from "../../../assets/img/bed/duvet-4.jpg";
import duvet5 from "../../../assets/img/bed/duvet-5.jpg";
import duvet6 from "../../../assets/img/bed/duvet-6.jpg";
import duvet7 from "../../../assets/img/bed/duvet-7.jpg";
import duvet8 from "../../../assets/img/bed/duvet-8.jpg";

const duvetImages = [
  duvet1, duvet2, duvet3, duvet4,
  duvet5, duvet6, duvet7, duvet8,
];

const Duvets = () => {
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

  /* Next / Prev */
  const nextImage = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % duvetImages.length);
  }, []);

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) =>
      prev === 0 ? duvetImages.length - 1 : prev - 1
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

      {/* Duvets Page */}
      <section className="bed-area-page">
        <div className="bed-area-container">
          <h2 className="bed-area-title">
            {t("duvets.title")}
          </h2>

          <p className="bed-area-desc">
            {t("duvets.description")}
          </p>

          <div className="bed-area-grid">
            {duvetImages.map((img, index) => (
              <div
                key={index}
                className="bed-area-card"
                role="button"
                tabIndex={0}
                onClick={() => openModal(index)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openModal(index);
                  }
                }}
                aria-label={t("duvets.viewImage", {
                  number: index + 1,
                })}
              >
                <img
                  src={img}
                  alt={t("duvets.imageAlt", {
                    number: index + 1,
                  })}
                />

                <div className="product-overlay">
                  <span className="product-title">
                    {t("duvets.title")}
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
          aria-label={t("duvets.modalTitle")}
          onClick={closeModal}
        >
          <button
            type="button"
            className="close-btn"
            onClick={closeModal}
            aria-label={t("duvets.close")}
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
            aria-label={t("duvets.previous")}
          >
            <FaChevronLeft />
          </button>

          <img
            src={duvetImages[currentIndex]}
            className="modal-image"
            alt={t("duvets.previewAlt", {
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
            aria-label={t("duvets.next")}
          >
            <FaChevronRight />
          </button>
        </div>
      )}

      <Footer />
    </>
  );
};

export default Duvets;
