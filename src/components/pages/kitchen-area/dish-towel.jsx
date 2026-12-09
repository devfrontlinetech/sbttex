
import { useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";


import Header from "../../layouts/header/header.jsx";
import Footer from "../../layouts/footer/footer.jsx";

import "../../../assets/css/menu-pages/kitchen-area.css";

/* Dish Towels / Tea Towels */
import dish1 from "../../../assets/img/kitchen/dish-towel-1.jpg";
import dish2 from "../../../assets/img/kitchen/dish-towel-2.jpg";
import dish3 from "../../../assets/img/kitchen/dish-towel-3.jpg";
import dish4 from "../../../assets/img/kitchen/dish-towel-4.jpg";
import dish5 from "../../../assets/img/kitchen/dish-towel-5.jpg";
import dish6 from "../../../assets/img/kitchen/dish-towel-6.jpg";
import dish7 from "../../../assets/img/kitchen/dish-towel-7.jpg";
import dish8 from "../../../assets/img/kitchen/dish-towel-8.jpg";

const dishImages = [
  dish1,
  dish2,
  dish3,
  dish4,
  dish5,
  dish6,
  dish7,
  dish8,
];

const DishTowel = () => {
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
    setCurrentIndex((prev) => (prev + 1) % dishImages.length);
  }, []);

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) =>
      prev === 0 ? dishImages.length - 1 : prev - 1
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
            {t("dishTowel.title")}
          </h2>

          <p className="kitchen-area-desc">
            {t("dishTowel.description")}
          </p>

          <div className="kitchen-area-grid">
            {dishImages.map((img, index) => (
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
                aria-label={t("dishTowel.viewImage", {
                  number: index + 1,
                })}
              >
                <img
                  src={img}
                  alt={t("dishTowel.imageAlt", {
                    number: index + 1,
                  })}
                />

                {/* Hover overlay */}
                <div className="product-overlay">
                  <span className="product-title">
                    {t("dishTowel.title")}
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
          aria-label={t("dishTowel.modalTitle")}
          onClick={closeModal}
        >
          <button
            type="button"
            className="close-btn"
            onClick={closeModal}
            aria-label={t("dishTowel.close")}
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
            aria-label={t("dishTowel.previous")}
          >
            <FaChevronLeft />
          </button>

          <img
            src={dishImages[currentIndex]}
            className="modal-image"
            alt={t("dishTowel.previewAlt", {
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
            aria-label={t("dishTowel.next")}
          >
            <FaChevronRight />
          </button>
        </div>
      )}

      <Footer />
    </>
  );
};

export default DishTowel;
