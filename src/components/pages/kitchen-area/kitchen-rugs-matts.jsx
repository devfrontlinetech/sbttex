import { useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";


import Header from "../../layouts/header/header.jsx";
import Footer from "../../layouts/footer/footer.jsx";

import "../../../assets/css/menu-pages/kitchen-area.css";

/* Kitchen Rugs / Mats */
import rug1 from "../../../assets/img/kitchen/kitchen-rug-1.jpg";
import rug2 from "../../../assets/img/kitchen/kitchen-rug-2.jpg";
import rug3 from "../../../assets/img/kitchen/kitchen-rug-3.jpg";
import rug4 from "../../../assets/img/kitchen/kitchen-rug-4.jpg";
import rug5 from "../../../assets/img/kitchen/kitchen-rug-5.jpg";
import rug6 from "../../../assets/img/kitchen/kitchen-rug-6.jpg";
import rug7 from "../../../assets/img/kitchen/kitchen-rug-7.jpg";
import rug8 from "../../../assets/img/kitchen/kitchen-rug-8.jpg";

const rugImages = [rug1, rug2, rug3, rug4, rug5, rug6, rug7, rug8];

const KitchenRug = () => {
  const { t } = useTranslation();

  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openModal = (index) => {
    setCurrentIndex(index);
    setIsOpen(true);
  };

  const closeModal = () => setIsOpen(false);

  const nextImage = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % rugImages.length);
  }, []);

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? rugImages.length - 1 : prev - 1));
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
          <h2 className="kitchen-area-title">{t("kitchenRug.title")}</h2>

          <p className="kitchen-area-desc">{t("kitchenRug.description")}</p>

          <div className="kitchen-area-grid">
            {rugImages.map((img, index) => (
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
                aria-label={t("kitchenRug.viewImage", {
                  number: index + 1,
                })}
              >
                <img
                  src={img}
                  alt={t("kitchenRug.imageAlt", {
                    number: index + 1,
                  })}
                />

                {/* Hover overlay */}
                <div className="product-overlay">
                  <span className="product-title">{t("kitchenRug.title")}</span>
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
          aria-label={t("kitchenRug.modalTitle")}
          onClick={closeModal}
        >
          <button
            type="button"
            className="close-btn"
            onClick={closeModal}
            aria-label={t("kitchenRug.close")}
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
            aria-label={t("kitchenRug.previous")}
          >
            <FaChevronLeft />
          </button>

          <img
            src={rugImages[currentIndex]}
            className="modal-image"
            alt={t("kitchenRug.previewAlt", {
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
            aria-label={t("kitchenRug.next")}
          >
            <FaChevronRight />
          </button>
        </div>
      )}

      <Footer />
    </>
  );
};

export default KitchenRug;
