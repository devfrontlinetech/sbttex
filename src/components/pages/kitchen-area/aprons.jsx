import { useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";


import Header from "../../layouts/header/header.jsx";
import Footer from "../../layouts/footer/footer.jsx";

import "../../../assets/css/menu-pages/kitchen-area.css";

import apron1 from "../../../assets/img/kitchen/apron-1.jpg";
import apron2 from "../../../assets/img/kitchen/apron-2.jpg";
import apron3 from "../../../assets/img/kitchen/apron-3.jpg";
import apron4 from "../../../assets/img/kitchen/apron-4.jpg";
import apron5 from "../../../assets/img/kitchen/apron-5.jpg";
import apron6 from "../../../assets/img/kitchen/apron-6.jpg";
import apron7 from "../../../assets/img/kitchen/apron-7.jpg";
import apron8 from "../../../assets/img/kitchen/apron-8.jpg";

const apronImages = [
  apron1,
  apron2,
  apron3,
  apron4,
  apron5,
  apron6,
  apron7,
  apron8,
];

const Aprons = () => {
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
    setCurrentIndex((prev) => (prev + 1) % apronImages.length);
  }, []);

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? apronImages.length - 1 : prev - 1));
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

      <section className="kitchen-area-page">
        <div className="kitchen-area-container">
          <h2 className="kitchen-area-title">{t("aprons.title")}</h2>

          <p className="kitchen-area-desc">{t("aprons.description")}</p>

          <div className="kitchen-area-grid">
            {apronImages.map((img, index) => (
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
                aria-label={t("aprons.viewImage", {
                  number: index + 1,
                })}
              >
                <img
                  src={img}
                  alt={t("aprons.imageAlt", {
                    number: index + 1,
                  })}
                />

                {/* Hover overlay */}
                <div className="product-overlay">
                  <span className="product-title">{t("aprons.title")}</span>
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
          aria-label={t("aprons.modalTitle")}
          onClick={closeModal}
        >
          <button
            type="button"
            className="close-btn"
            onClick={closeModal}
            aria-label={t("aprons.close")}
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
            aria-label={t("aprons.previous")}
          >
            <FaChevronLeft />
          </button>

          <img
            src={apronImages[currentIndex]}
            className="modal-image"
            alt={t("aprons.previewAlt", {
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
            aria-label={t("aprons.next")}
          >
            <FaChevronRight />
          </button>
        </div>
      )}

      <Footer />
    </>
  );
};

export default Aprons;
