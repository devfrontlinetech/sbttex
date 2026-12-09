import { useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";

import Header from "../../layouts/header/header.jsx";
import Footer from "../../layouts/footer/footer.jsx";
import "../../../assets/css/menu-pages/bed-area.css";

/* ================= Mosquito Net Images ================= */
import nets1 from "../../../assets/img/bed/net-1.jpg";
import nets2 from "../../../assets/img/bed/net-2.jpg";
import nets3 from "../../../assets/img/bed/net-3.jpg";
import nets4 from "../../../assets/img/bed/net-3.jpg";
import nets5 from "../../../assets/img/bed/net-5.jpg";
import nets6 from "../../../assets/img/bed/net-1.jpg";
import nets7 from "../../../assets/img/bed/net-2.jpg";
import nets8 from "../../../assets/img/bed/net-8.jpg";

const netImages = [nets1, nets2, nets3, nets4, nets5, nets6, nets7, nets8];

const MosquitoNets = () => {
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
    setCurrentIndex((prev) => (prev + 1) % netImages.length);
  }, []);

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? netImages.length - 1 : prev - 1));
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

      {/* Mosquito Nets Page */}
      <section className="bed-area-page">
        <div className="bed-area-container">
          <h2 className="bed-area-title">{t("mosquitoNets.title")}</h2>

          <p className="bed-area-desc">{t("mosquitoNets.description")}</p>

          <div className="bed-area-grid">
            {netImages.map((img, index) => (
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
                aria-label={t("mosquitoNets.viewImage", {
                  number: index + 1,
                })}
              >
                <img
                  src={img}
                  alt={t("mosquitoNets.imageAlt", {
                    number: index + 1,
                  })}
                />

                <div className="product-overlay">
                  <span className="product-title">
                    {t("mosquitoNets.title")}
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
          aria-label={t("mosquitoNets.modalTitle")}
          onClick={closeModal}
        >
          <button
            type="button"
            className="close-btn"
            onClick={closeModal}
            aria-label={t("mosquitoNets.close")}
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
            aria-label={t("mosquitoNets.previous")}
          >
            <FaChevronLeft />
          </button>

          <img
            src={netImages[currentIndex]}
            className="modal-image"
            alt={t("mosquitoNets.previewAlt", {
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
            aria-label={t("mosquitoNets.next")}
          >
            <FaChevronRight />
          </button>
        </div>
      )}

      <Footer />
    </>
  );
};

export default MosquitoNets;
