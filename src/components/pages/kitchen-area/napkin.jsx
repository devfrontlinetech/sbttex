import { useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";


import Header from "../../layouts/header/header.jsx";
import Footer from "../../layouts/footer/footer.jsx";

import "../../../assets/css/menu-pages/kitchen-area.css";

// Napkin images
import napkin1 from "../../../assets/img/kitchen/napkin-1.jpg";
import napkin2 from "../../../assets/img/kitchen/napkin-2.jpg";
import napkin3 from "../../../assets/img/kitchen/napkin-3.jpg";
import napkin4 from "../../../assets/img/kitchen/napkin-4.jpg";
import napkin5 from "../../../assets/img/kitchen/napkin-5.jpg";
import napkin6 from "../../../assets/img/kitchen/napkin-6.jpg";
import napkin7 from "../../../assets/img/kitchen/napkin-7.jpg";
import napkin8 from "../../../assets/img/kitchen/napkin-8.jpg";

const napkinImages = [
  napkin1,
  napkin2,
  napkin3,
  napkin4,
  napkin5,
  napkin6,
  napkin7,
  napkin8,
];

const Napkin = () => {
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
    setCurrentIndex((prev) => (prev + 1) % napkinImages.length);
  }, []);

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) =>
      prev === 0 ? napkinImages.length - 1 : prev - 1,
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

      {/* Kitchen Area Page */}
      <section className="kitchen-area-page">
        <div className="kitchen-area-container">
          <h2 className="kitchen-area-title">{t("napkin.title")}</h2>

          <p className="kitchen-area-desc">{t("napkin.description")}</p>

          <div className="kitchen-area-grid">
            {napkinImages.map((img, index) => (
              <div
                key={index}
                className="kitchen-area-card"
                role="button"
                tabIndex={0}
                onClick={() => openModal(index)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openModal(index);
                  }
                }}
                aria-label={t("napkin.viewImage", {
                  number: index + 1,
                })}
              >
                <img
                  src={img}
                  alt={t("napkin.imageAlt", {
                    number: index + 1,
                  })}
                />

                {/* Hover overlay */}
                <div className="product-overlay">
                  <span className="product-title">{t("napkin.title")}</span>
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
          aria-label={t("napkin.modalTitle")}
          onClick={closeModal}
        >
          <button
            type="button"
            className="close-btn"
            onClick={closeModal}
            aria-label={t("napkin.close")}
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
            aria-label={t("napkin.previous")}
          >
            <FaChevronLeft />
          </button>

          <img
            src={napkinImages[currentIndex]}
            className="modal-image"
            alt={t("napkin.previewAlt", {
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
            aria-label={t("napkin.next")}
          >
            <FaChevronRight />
          </button>
        </div>
      )}

      <Footer />
    </>
  );
};

export default Napkin;
