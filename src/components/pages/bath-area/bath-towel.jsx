import { useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";


import Header from "../../layouts/header/header.jsx";
import Footer from "../../layouts/footer/footer.jsx";
import "../../../assets/css/menu-pages/bath-area.css";

/* ================= Bath Towel Images ================= */
import towel1 from "../../../assets/img/bath/towel-1.jpg";
import towel2 from "../../../assets/img/bath/towel-2.jpg";
import towel3 from "../../../assets/img/bath/towel-3.jpg";
import towel4 from "../../../assets/img/bath/towel-4.jpg";
import towel5 from "../../../assets/img/bath/towel-5.jpg";
import towel6 from "../../../assets/img/bath/towel-3.jpg";
import towel7 from "../../../assets/img/bath/towel-7.jpg";
import towel8 from "../../../assets/img/bath/towel-8.jpg";

const bathImages = [
  towel1,
  towel2,
  towel3,
  towel4,
  towel5,
  towel6,
  towel7,
  towel8,
];

const BathTowel = () => {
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
    setCurrentIndex((prev) => (prev + 1) % bathImages.length);
  }, []);

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? bathImages.length - 1 : prev - 1));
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

      {/* Bath Towel Page */}
      <section className="bath-area-page">
        <div className="bath-area-container">
          <h2 className="bath-area-title">{t("bathTowel.title")}</h2>

          <p className="bath-area-desc">{t("bathTowel.description")}</p>

          <div className="bath-area-grid">
            {bathImages.map((img, index) => (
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
                aria-label={t("bathTowel.viewImage", {
                  number: index + 1,
                })}
              >
                <img
                  src={img}
                  alt={t("bathTowel.imageAlt", {
                    number: index + 1,
                  })}
                />

                {/* Hover overlay */}
                <div className="product-overlay">
                  <span className="product-title">{t("bathTowel.title")}</span>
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
          aria-label={t("bathTowel.modalTitle")}
          onClick={closeModal}
        >
          <button
            type="button"
            className="close-btn"
            onClick={closeModal}
            aria-label={t("bathTowel.close")}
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
            aria-label={t("bathTowel.previous")}
          >
           <FaChevronLeft />
          </button>

          <img
            src={bathImages[currentIndex]}
            className="modal-image"
            alt={t("bathTowel.previewAlt", {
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
            aria-label={t("bathTowel.next")}
          >
          <FaChevronRight />
          </button>
        </div>
      )}

      <Footer />
    </>
  );
};

export default BathTowel;
