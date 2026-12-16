
import { useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import {
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

import Header from "../../layouts/header/header.jsx";
import Footer from "../../layouts/footer/footer.jsx";

import "../../../assets/css/menu-pages/kitchen-area.css";

/* Double Mittens */
import doubleMitt1 from "../../../assets/img/kitchen/double-mitt-01.jpg";
import doubleMitt2 from "../../../assets/img/kitchen/double-mitt-02.jpg";
import doubleMitt3 from "../../../assets/img/kitchen/double-mitt-03.jpg";
import doubleMitt4 from "../../../assets/img/kitchen/double-mitt-04.jpg";
import doubleMitt5 from "../../../assets/img/kitchen/double-mitt-05.jpg";
import doubleMitt6 from "../../../assets/img/kitchen/double-mitt-06.jpg";
import doubleMitt7 from "../../../assets/img/kitchen/double-mitt-07.jpg";

const doubleMittenImages = [
  doubleMitt1,
  doubleMitt2,
  doubleMitt3,
  doubleMitt4,
  doubleMitt5,
  doubleMitt6,
  doubleMitt7,
];

const DoubleMitten = () => {
  const { t } = useTranslation();

  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  /* Modal Controls */
  const openModal = (index) => {
    setCurrentIndex(index);
    setIsOpen(true);
  };

  const closeModal = () => setIsOpen(false);

  const nextImage = useCallback(() => {
    setCurrentIndex(
      (prev) => (prev + 1) % doubleMittenImages.length
    );
  }, []);

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) =>
      prev === 0
        ? doubleMittenImages.length - 1
        : prev - 1
    );
  }, []);

  /* Keyboard Navigation */
  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, nextImage, prevImage]);

  return (
    <>
      <Header />

      {/* Double Mitten Page */}
      <section className="kitchen-area-page">
        <div className="kitchen-area-container">
          <h2 className="kitchen-area-title">
            {t("doubleMitten.title")}
          </h2>

          <p className="kitchen-area-desc">
            {t("doubleMitten.description")}
          </p>

          <div className="kitchen-area-grid">
            {doubleMittenImages.map((img, index) => (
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
                aria-label={t("doubleMitten.viewImage", {
                  number: index + 1,
                })}
              >
                <img
                  src={img}
                  alt={t("doubleMitten.imageAlt", {
                    number: index + 1,
                  })}
                />

                {/* Hover Overlay */}
                <div className="product-overlay">
                  <span className="product-title">
                    {t("doubleMitten.title")}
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
          aria-label={t("doubleMitten.modalTitle")}
          onClick={closeModal}
        >
          <button
            type="button"
            className="close-btn"
            onClick={closeModal}
            aria-label={t("doubleMitten.close")}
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
            aria-label={t("doubleMitten.previous")}
          >
            <FaChevronLeft />
          </button>

          <img
            src={doubleMittenImages[currentIndex]}
            className="modal-image"
            alt={t("doubleMitten.previewAlt", {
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
            aria-label={t("doubleMitten.next")}
          >
            <FaChevronRight />
          </button>
        </div>
      )}

      <Footer />
    </>
  );
};

export default DoubleMitten;
