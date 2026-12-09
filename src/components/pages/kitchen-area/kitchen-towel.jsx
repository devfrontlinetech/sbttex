
import { useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";


import Header from "../../layouts/header/header.jsx";
import Footer from "../../layouts/footer/footer.jsx";

import "../../../assets/css/menu-pages/kitchen-area.css";

// Kitchen towel images
import towel1 from "../../../assets/img/kitchen/kitchen-towel-1.jpg";
import towel2 from "../../../assets/img/kitchen/kitchen-towel-2.jpg";
import towel3 from "../../../assets/img/kitchen/kitchen-towel-3.jpg";
import towel4 from "../../../assets/img/kitchen/kitchen-towel-4.jpg";
import towel5 from "../../../assets/img/kitchen/kitchen-towel-5.jpg";
import towel6 from "../../../assets/img/kitchen/kitchen-towel-6.jpg";
import towel7 from "../../../assets/img/kitchen/kitchen-towel-7.jpg";
import towel8 from "../../../assets/img/kitchen/kitchen-towel-8.jpg";

const towelImages = [
  towel1,
  towel2,
  towel3,
  towel4,
  towel5,
  towel6,
  towel7,
  towel8,
];

const KitchenTowels = () => {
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
    setCurrentIndex((prev) => (prev + 1) % towelImages.length);
  }, []);

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) =>
      prev === 0 ? towelImages.length - 1 : prev - 1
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
          <h2 className="kitchen-area-title">
            {t("kitchenTowels.title")}
          </h2>

          <p className="kitchen-area-desc">
            {t("kitchenTowels.description")}
          </p>

          <div className="kitchen-area-grid">
            {towelImages.map((img, index) => (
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
                aria-label={t("kitchenTowels.viewImage", {
                  number: index + 1,
                })}
              >
                <img
                  src={img}
                  alt={t("kitchenTowels.imageAlt", {
                    number: index + 1,
                  })}
                />

                {/* Hover overlay */}
                <div className="product-overlay">
                  <span className="product-title">
                    {t("kitchenTowels.title")}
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
          aria-label={t("kitchenTowels.modalTitle")}
          onClick={closeModal}
        >
          <button
            type="button"
            className="close-btn"
            onClick={closeModal}
            aria-label={t("kitchenTowels.close")}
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
            aria-label={t("kitchenTowels.previous")}
          >
            <FaChevronLeft />
          </button>

          <img
            src={towelImages[currentIndex]}
            className="modal-image"
            alt={t("kitchenTowels.previewAlt", {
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
            aria-label={t("kitchenTowels.next")}
          >
            <FaChevronRight />
          </button>
        </div>
      )}

      <Footer />
    </>
  );
};

export default KitchenTowels;
