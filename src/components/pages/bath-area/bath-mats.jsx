import { useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";

import Header from "../../layouts/header/header.jsx";
import Footer from "../../layouts/footer/footer.jsx";
import "../../../assets/css/menu-pages/bath-area.css";

import mat1 from "../../../assets/img/bath/mat-1.jpg";
import mat2 from "../../../assets/img/bath/mat-2.jpg";
import mat3 from "../../../assets/img/bath/mat-3.jpg";
import mat4 from "../../../assets/img/bath/mat-4.jpg";
import mat5 from "../../../assets/img/bath/mat-5.jpg";
import mat6 from "../../../assets/img/bath/mat-6.jpg";
import mat7 from "../../../assets/img/bath/mat-7.jpg";
import mat8 from "../../../assets/img/bath/mat-8.jpg";

const bathMatsImages = [mat1, mat2, mat3, mat4, mat5, mat6, mat7, mat8];

const BathMats = () => {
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
    setCurrentIndex((prev) => (prev + 1) % bathMatsImages.length);
  }, []);

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) =>
      prev === 0 ? bathMatsImages.length - 1 : prev - 1,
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

      {/* Bath Mats Page */}
      <section className="bath-area-page">
        <div className="bath-area-container">
          <h2 className="bath-area-title">{t("bathMats.title")}</h2>

          <p className="bath-area-desc">{t("bathMats.description")}</p>

          <div className="bath-area-grid">
            {bathMatsImages.map((img, index) => (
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
                aria-label={t("bathMats.viewImage", {
                  number: index + 1,
                })}
              >
                <img
                  src={img}
                  alt={t("bathMats.imageAlt", {
                    number: index + 1,
                  })}
                />

                {/* Hover overlay */}
                <div className="product-overlay">
                  <span className="product-title">{t("bathMats.title")}</span>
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
          aria-label={t("bathMats.modalTitle")}
          onClick={closeModal}
        >
          <button
            type="button"
            className="close-btn"
            onClick={closeModal}
            aria-label={t("bathMats.close")}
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
            aria-label={t("bathMats.previous")}
          >
            <FaChevronLeft />
          </button>

          <img
            src={bathMatsImages[currentIndex]}
            className="modal-image"
            alt={t("bathMats.previewAlt", {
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
            aria-label={t("bathMats.next")}
          >
            <FaChevronRight />
          </button>
        </div>
      )}

      <Footer />
    </>
  );
};

export default BathMats;
