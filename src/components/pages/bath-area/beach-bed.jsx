import { useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";

import Header from "../../layouts/header/header.jsx";
import Footer from "../../layouts/footer/footer.jsx";
import "../../../assets/css/menu-pages/bath-area.css";

/* ================= Beach Beds Images ================= */
import beachbed1 from "../../../assets/img/bath/beach-bed-1.jpg";
import beachbed2 from "../../../assets/img/bath/beach-bed-2.jpg";
import beachbed3 from "../../../assets/img/bath/beach-bed-3.jpg";
import beachbed4 from "../../../assets/img/bath/beach-bed-4.jpg";
import beachbed5 from "../../../assets/img/bath/beach-bed-5.jpg";
import beachbed6 from "../../../assets/img/bath/beach-bed-6.jpg";
import beachbed7 from "../../../assets/img/bath/beach-bed-7.jpg";
import beachbed8 from "../../../assets/img/bath/beach-bed-8.jpg";

const beachBedImages = [
  beachbed1,
  beachbed2,
  beachbed3,
  beachbed4,
  beachbed5,
  beachbed6,
  beachbed7,
  beachbed8,
];

const BeachBed = () => {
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
    setCurrentIndex((prev) => (prev + 1) % beachBedImages.length);
  }, []);

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) =>
      prev === 0 ? beachBedImages.length - 1 : prev - 1,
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

      {/* Beach Bed Page */}
      <section className="bath-area-page">
        <div className="bath-area-container">
          <h2 className="bath-area-title">{t("beachBed.title")}</h2>

          <p className="bath-area-desc">{t("beachBed.description")}</p>

          <div className="bath-area-grid">
            {beachBedImages.map((img, index) => (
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
                aria-label={t("beachBed.viewImage", {
                  number: index + 1,
                })}
              >
                <img
                  src={img}
                  alt={t("beachBed.imageAlt", {
                    number: index + 1,
                  })}
                />

                {/* Hover overlay */}
                <div className="product-overlay">
                  <span className="product-title">{t("beachBed.title")}</span>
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
          aria-label={t("beachBed.modalTitle")}
          onClick={closeModal}
        >
          <button
            type="button"
            className="close-btn"
            onClick={closeModal}
            aria-label={t("beachBed.close")}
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
            aria-label={t("beachBed.previous")}
          >
            <FaChevronLeft />
          </button>

          <img
            src={beachBedImages[currentIndex]}
            className="modal-image"
            alt={t("beachBed.previewAlt", {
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
            aria-label={t("beachBed.next")}
          >
            <FaChevronRight />
          </button>
        </div>
      )}

      <Footer />
    </>
  );
};

export default BeachBed;
