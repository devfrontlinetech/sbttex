import { useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";

import Header from "../../layouts/header/header.jsx";
import Footer from "../../layouts/footer/footer.jsx";
import "../../../assets/css/menu-pages/bath-area.css";

/* ================= Shower Curtains Images ================= */
import curtain1 from "../../../assets/img/bath/curtain-1.jpg";
import curtain2 from "../../../assets/img/bath/curtain-2.jpg";
import curtain3 from "../../../assets/img/bath/curtain-3.jpg";
import curtain4 from "../../../assets/img/bath/curtain-4.jpg";
import curtain5 from "../../../assets/img/bath/curtain-4.jpg";
import curtain6 from "../../../assets/img/bath/curtain-3.jpg";
import curtain7 from "../../../assets/img/bath/curtain-1.jpg";
import curtain8 from "../../../assets/img/bath/curtain-2.jpg";

const showerCurtainsImages = [
  curtain1,
  curtain2,
  curtain3,
  curtain4,
  curtain5,
  curtain6,
  curtain7,
  curtain8,
];

const ShowerCurtains = () => {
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
    setCurrentIndex((prev) => (prev + 1) % showerCurtainsImages.length);
  }, []);

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) =>
      prev === 0 ? showerCurtainsImages.length - 1 : prev - 1,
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

      {/* Shower Curtains Page */}
      <section className="bath-area-page">
        <div className="bath-area-container">
          <h2 className="bath-area-title">{t("showerCurtains.title")}</h2>

          <p className="bath-area-desc">{t("showerCurtains.description")}</p>

          <div className="bath-area-grid">
            {showerCurtainsImages.map((img, index) => (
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
                aria-label={t("showerCurtains.viewImage", {
                  number: index + 1,
                })}
              >
                <img
                  src={img}
                  alt={t("showerCurtains.imageAlt", {
                    number: index + 1,
                  })}
                />

                {/* Hover overlay */}
                <div className="product-overlay">
                  <span className="product-title">
                    {t("showerCurtains.title")}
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
          aria-label={t("showerCurtains.modalTitle")}
          onClick={closeModal}
        >
          <button
            type="button"
            className="close-btn"
            onClick={closeModal}
            aria-label={t("showerCurtains.close")}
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
            aria-label={t("showerCurtains.previous")}
          >
            <FaChevronLeft />
          </button>

          <img
            src={showerCurtainsImages[currentIndex]}
            className="modal-image"
            alt={t("showerCurtains.previewAlt", {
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
            aria-label={t("showerCurtains.next")}
          >
            <FaChevronRight />
          </button>
        </div>
      )}

      <Footer />
    </>
  );
};

export default ShowerCurtains;
