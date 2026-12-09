import { useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";

import Header from "../../layouts/header/header.jsx";
import Footer from "../../layouts/footer/footer.jsx";
import "../../../assets/css/menu-pages/bed-area.css";

/* ================= Bed Sheet Images ================= */
import bed1 from "../../../assets/img/bed/bed-sheet-1.jpg";
import bed2 from "../../../assets/img/bed/bed-sheet-2.jpg";
import bed3 from "../../../assets/img/bed/bed-sheet-3.jpg";
import bed4 from "../../../assets/img/bed/bed-sheet-4.jpg";
import bed5 from "../../../assets/img/bed/bed-sheet-5.jpg";
import bed6 from "../../../assets/img/bed/bed-sheet-6.jpg";
import bed7 from "../../../assets/img/bed/bed-sheet-7.jpg";
import bed8 from "../../../assets/img/bed/bed-sheet-8.jpg";
import bed9 from "../../../assets/img/bed/bed-sheet-8.jpg";
import bed10 from "../../../assets/img/bed/bed-sheet-1.jpg";
import bed11 from "../../../assets/img/bed/bed-sheet-7.jpg";
import bed12 from "../../../assets/img/bed/bed-sheet-2.jpg";
import bed13 from "../../../assets/img/bed/bed-sheet-3.jpg";
import bed14 from "../../../assets/img/bed/bed-sheet-6.jpg";
import bed15 from "../../../assets/img/bed/bed-sheet-5.jpg";
import bed16 from "../../../assets/img/bed/bed-sheet-4.jpg";

const bedSheetImages = [
  bed1,
  bed2,
  bed3,
  bed4,
  bed5,
  bed6,
  bed7,
  bed8,
  bed9,
  bed10,
  bed11,
  bed12,
  bed13,
  bed14,
  bed15,
  bed16,
];

const BedSheet = () => {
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
    setCurrentIndex((prev) => (prev + 1) % bedSheetImages.length);
  }, []);

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) =>
      prev === 0 ? bedSheetImages.length - 1 : prev - 1,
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

      {/* Bed Sheet Page */}
      <section className="bed-area-page">
        <div className="bed-area-container">
          <h2 className="bed-area-title">{t("bedSheet.title")}</h2>

          <p className="bed-area-desc">{t("bedSheet.description")}</p>

          <div className="bed-area-grid">
            {bedSheetImages.map((img, index) => (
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
                aria-label={t("bedSheet.viewImage", {
                  number: index + 1,
                })}
              >
                <img
                  src={img}
                  alt={t("bedSheet.imageAlt", {
                    number: index + 1,
                  })}
                />

                {/* Hover Overlay */}
                <div className="product-overlay">
                  <span className="product-title">{t("bedSheet.title")}</span>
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
          aria-label={t("bedSheet.modalTitle")}
          onClick={closeModal}
        >
          <button
            type="button"
            className="close-btn"
            onClick={closeModal}
            aria-label={t("bedSheet.close")}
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
            aria-label={t("bedSheet.previous")}
          >
            <FaChevronLeft />
          </button>

          <img
            src={bedSheetImages[currentIndex]}
            className="modal-image"
            alt={t("bedSheet.previewAlt", {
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
            aria-label={t("bedSheet.next")}
          >
            <FaChevronRight />
          </button>
        </div>
      )}

      <Footer />
    </>
  );
};

export default BedSheet;
