import { useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";

import Header from "../../layouts/header/header.jsx";
import Footer from "../../layouts/footer/footer.jsx";
import "../../../assets/css/menu-pages/bath-area.css";

/* ================= Beach Towels Images ================= */
import beach1 from "../../../assets/img/bath/beach-towel-1.jpg";
import beach2 from "../../../assets/img/bath/beach-towel-2.jpg";
import beach3 from "../../../assets/img/bath/beach-towel-3.jpg";
import beach4 from "../../../assets/img/bath/beach-towel-4.jpg";

const beachTowelsImages = [beach1, beach2, beach3, beach4];

const BeachTowel = () => {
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
    setCurrentIndex((prev) => (prev + 1) % beachTowelsImages.length);
  }, []);

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) =>
      prev === 0 ? beachTowelsImages.length - 1 : prev - 1,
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

      {/* Beach Towel Page */}
      <section className="bath-area-page">
        <div className="bath-area-container">
          <h2 className="bath-area-title">{t("beachTowel.title")}</h2>

          <p className="bath-area-desc">{t("beachTowel.description")}</p>

          <div className="bath-area-grid">
            {beachTowelsImages.map((img, index) => (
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
                aria-label={t("beachTowel.viewImage", {
                  number: index + 1,
                })}
              >
                <img
                  src={img}
                  alt={t("beachTowel.imageAlt", {
                    number: index + 1,
                  })}
                />

                {/* Hover overlay */}
                <div className="product-overlay">
                  <span className="product-title">{t("beachTowel.title")}</span>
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
          aria-label={t("beachTowel.modalTitle")}
          onClick={closeModal}
        >
          <button
            type="button"
            className="close-btn"
            onClick={closeModal}
            aria-label={t("beachTowel.close")}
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
            aria-label={t("beachTowel.previous")}
          >
            <FaChevronLeft />
          </button>

          <img
            src={beachTowelsImages[currentIndex]}
            className="modal-image"
            alt={t("beachTowel.previewAlt", {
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
            aria-label={t("beachTowel.next")}
          >
            <FaChevronRight />
          </button>
        </div>
      )}

      <Footer />
    </>
  );
};

export default BeachTowel;
