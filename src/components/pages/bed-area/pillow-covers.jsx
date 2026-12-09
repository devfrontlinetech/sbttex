import { useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";

import Header from "../../layouts/header/header.jsx";
import Footer from "../../layouts/footer/footer.jsx";
import "../../../assets/css/menu-pages/bed-area.css";

/* ================= Pillow Cover Images ================= */
import pillow1 from "../../../assets/img/bed/pillow-1.jpg";
import pillow2 from "../../../assets/img/bed/pillow-2.jpg";
import pillow3 from "../../../assets/img/bed/pillow-3.jpg";
import pillow4 from "../../../assets/img/bed/pillow-4.jpg";
import pillow5 from "../../../assets/img/bed/pillow-5.jpg";
import pillow6 from "../../../assets/img/bed/pillow-6.jpg";
import pillow7 from "../../../assets/img/bed/pillow-7.jpg";
import pillow8 from "../../../assets/img/bed/pillow-8.jpg";

const pillowImages = [
  pillow1,
  pillow2,
  pillow3,
  pillow4,
  pillow5,
  pillow6,
  pillow7,
  pillow8,
];

const PillowCovers = () => {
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
    setCurrentIndex((prev) => (prev + 1) % pillowImages.length);
  }, []);

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) =>
      prev === 0 ? pillowImages.length - 1 : prev - 1,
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

      {/* Pillow Covers Page */}
      <section className="bed-area-page">
        <div className="bed-area-container">
          <h2 className="bed-area-title">{t("pillowCovers.title")}</h2>

          <p className="bed-area-desc">{t("pillowCovers.description")}</p>

          <div className="bed-area-grid">
            {pillowImages.map((img, index) => (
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
                aria-label={t("pillowCovers.viewImage", {
                  number: index + 1,
                })}
              >
                <img
                  src={img}
                  alt={t("pillowCovers.imageAlt", {
                    number: index + 1,
                  })}
                />

                <div className="product-overlay">
                  <span className="product-title">
                    {t("pillowCovers.title")}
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
          aria-label={t("pillowCovers.modalTitle")}
          onClick={closeModal}
        >
          <button
            type="button"
            className="close-btn"
            onClick={closeModal}
            aria-label={t("pillowCovers.close")}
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
            aria-label={t("pillowCovers.previous")}
          >
            <FaChevronLeft />
          </button>

          <img
            src={pillowImages[currentIndex]}
            className="modal-image"
            alt={t("pillowCovers.previewAlt", {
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
            aria-label={t("pillowCovers.next")}
          >
            <FaChevronRight />
          </button>
        </div>
      )}

      <Footer />
    </>
  );
};

export default PillowCovers;
