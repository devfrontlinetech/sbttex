import { useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";

import Header from "../../layouts/header/header.jsx";
import Footer from "../../layouts/footer/footer.jsx";

import "../../../assets/css/menu-pages/sofa.css";

/* Chair Images */
import chair1 from "../../../assets/img/landing/chair-1.jpg";
import chair2 from "../../../assets/img/landing/chair-2.jpg";
import chair3 from "../../../assets/img/landing/chair-3.jpg";
import chair4 from "../../../assets/img/landing/chair-4.jpg";
import chair5 from "../../../assets/img/landing/chair-5.jpg";
import chair6 from "../../../assets/img/landing/chair-6.jpg";
import chair7 from "../../../assets/img/landing/chair-7.jpg";
import chair8 from "../../../assets/img/landing/chair-8.jpg";

// import chair9 from "../../../assets/img/landing/chair-9.jpg";
// import chair10 from "../../../assets/img/landing/chair-10.jpg";
// import chair11 from "../../../assets/img/landing/chair-11.jpg";
// import chair12 from "../../../assets/img/landing/chair-12.jpg";
// import chair13 from "../../../assets/img/landing/chair-13.jpg";
// import chair14 from "../../../assets/img/landing/chair-14.jpg";
// import chair15 from "../../../assets/img/landing/chair-15.jpg";
// import chair16 from "../../../assets/img/landing/chair-16.jpg";

const chairImages = [
  chair1,
  chair2,
  chair3,
  chair4,
  chair5,
  chair6,
  chair7,
  chair8,
  // chair9,
  // chair10,
  // chair11,
  // chair12,
  // chair13,
  // chair14,
  // chair15,
  // chair16,
];

const ChairCloth = () => {
  const { t } = useTranslation();

  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  /* Modal controls */
  const openModal = (index) => {
    setCurrentIndex(index);
    setIsOpen(true);
  };

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  const nextImage = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % chairImages.length);
  }, []);

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? chairImages.length - 1 : prev - 1));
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
  }, [isOpen, closeModal, nextImage, prevImage]);

  return (
    <>
      <Header />

      <section className="sofa-page">
        <div className="sofa-container">
          <h2 className="sofa-title">{t("chair.title")}</h2>

          <p className="sofa-desc">{t("chair.description")}</p>

          <div className="sofa-grid">
            {chairImages.map((img, index) => (
              <div
                key={index}
                className="sofa-card"
                onClick={() => openModal(index)}
                role="button"
                tabIndex={0}
                aria-label={t("chair.viewImage", {
                  number: index + 1,
                })}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openModal(index);
                  }
                }}
              >
                <img
                  src={img}
                  alt={t("chair.imageAlt", {
                    number: index + 1,
                  })}
                />

                <div className="product-overlay">
                  <span className="product-title">{t("chair.title")}</span>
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
          aria-label={t("chair.modalTitle")}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              closeModal();
            }
          }}
        >
          <button
            type="button"
            className="close-btn"
            onClick={closeModal}
            aria-label={t("chair.close")}
          >
            <FaTimes />
          </button>

          <button
            type="button"
            className="nav-btn prev"
            onClick={prevImage}
            aria-label={t("chair.previous")}
          >
            <FaChevronLeft />
          </button>

          <img
            src={chairImages[currentIndex]}
            className="modal-image"
            alt={t("chair.previewAlt", {
              number: currentIndex + 1,
            })}
          />

          <button
            type="button"
            className="nav-btn next"
            onClick={nextImage}
            aria-label={t("chair.next")}
          >
            <FaChevronRight />
          </button>
        </div>
      )}

      <Footer />
    </>
  );
};

export default ChairCloth;
