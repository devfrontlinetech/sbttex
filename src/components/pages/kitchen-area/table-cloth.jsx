import { useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";


import Header from "../../layouts/header/header.jsx";
import Footer from "../../layouts/footer/footer.jsx";

import "../../../assets/css/menu-pages/sofa.css";

import table1 from "../../../assets/img/landing/tablecloth-1.jpg";
import table2 from "../../../assets/img/landing/tablecloth-2.jpg";
import table3 from "../../../assets/img/landing/tablecloth-3.jpg";
import table4 from "../../../assets/img/landing/tablecloth-4.jpg";
import table5 from "../../../assets/img/landing/tablecloth-5.jpg";
import table6 from "../../../assets/img/landing/tablecloth-6.jpg";
import table7 from "../../../assets/img/landing/tablecloth-7.jpg";
import table8 from "../../../assets/img/landing/tablecloth-8.jpg";

const TableClothImages = [
  table1,
  table2,
  table3,
  table4,
  table5,
  table6,
  table7,
  table8,
];

const TableCloth = () => {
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
    setCurrentIndex((prev) => (prev + 1) % TableClothImages.length);
  }, []);

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) =>
      prev === 0 ? TableClothImages.length - 1 : prev - 1,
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

      <section className="sofa-page">
        <div className="sofa-container">
          <h2 className="sofa-title">{t("tableCloth.title")}</h2>

          <p className="sofa-desc">{t("tableCloth.description")}</p>

          <div className="sofa-grid">
            {TableClothImages.map((img, index) => (
              <div
                key={index}
                className="sofa-card"
                role="button"
                tabIndex={0}
                onClick={() => openModal(index)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openModal(index);
                  }
                }}
                aria-label={t("tableCloth.viewImage", {
                  number: index + 1,
                })}
              >
                <img
                  src={img}
                  alt={t("tableCloth.imageAlt", {
                    number: index + 1,
                  })}
                />

                {/* Hover overlay */}
                <div className="product-overlay">
                  <span className="product-title">{t("tableCloth.title")}</span>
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
          aria-label={t("tableCloth.modalTitle")}
          onClick={closeModal}
        >
          <button
            type="button"
            className="close-btn"
            onClick={closeModal}
            aria-label={t("tableCloth.close")}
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
            aria-label={t("tableCloth.previous")}
          >
            <FaChevronLeft />
          </button>

          <img
            src={TableClothImages[currentIndex]}
            className="modal-image"
            alt={t("tableCloth.previewAlt", {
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
            aria-label={t("tableCloth.next")}
          >
            <FaChevronRight />
          </button>
        </div>
      )}

      <Footer />
    </>
  );
};

export default TableCloth;
