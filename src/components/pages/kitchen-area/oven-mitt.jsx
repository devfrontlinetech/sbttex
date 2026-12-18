import { useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";

import Header from "../../layouts/header/header.jsx";
import Footer from "../../layouts/footer/footer.jsx";

import "../../../assets/css/menu-pages/kitchen-area.css";

/* ================= Oven Mitt Images ================= */
import mitt1 from "../../../assets/img/kitchen/oven-mitt-1.jpg";
import mitt2 from "../../../assets/img/kitchen/oven-mitt-2.jpg";
import mitt3 from "../../../assets/img/kitchen/oven-mitt-3.jpg";
import mitt4 from "../../../assets/img/kitchen/oven-mitt-4.jpg";
import mitt5 from "../../../assets/img/kitchen/oven-mitt-5.jpg";
import mitt6 from "../../../assets/img/kitchen/oven-mitt-6.jpg";
import mitt7 from "../../../assets/img/kitchen/oven-mitt-7.jpg";
import mitt8 from "../../../assets/img/kitchen/oven-mitt-8.jpg";

/* ================= Pot Holder Images ================= */
import pot1 from "../../../assets/img/kitchen/pott-1.jpg";
import pot2 from "../../../assets/img/kitchen/pott-2.jpg";
import pot3 from "../../../assets/img/kitchen/pott-3.jpg";
import pot4 from "../../../assets/img/kitchen/pott-4.jpg";
import pot5 from "../../../assets/img/kitchen/pott-5.jpg";
import pot6 from "../../../assets/img/kitchen/pott-6.jpg";
import pot7 from "../../../assets/img/kitchen/pott-7.jpg";
import pot8 from "../../../assets/img/kitchen/pott-8.jpg";

const ovenMittImages = [mitt1, mitt2, mitt3, mitt4, mitt5, mitt6, mitt7, mitt8];

const potHolderImages = [pot1, pot2, pot3, pot4, pot5, pot6, pot7, pot8];

const OvenMitt = () => {
  const { t } = useTranslation();

  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeImages, setActiveImages] = useState([]);
  const [activeCategory, setActiveCategory] = useState("");

  /* Open modal */
  const openModal = (images, index, category) => {
    setActiveImages(images);
    setCurrentIndex(index);
    setActiveCategory(category);
    setIsOpen(true);
  };

  const closeModal = () => setIsOpen(false);

  const nextImage = useCallback(() => {
    setCurrentIndex((prev) =>
      activeImages.length ? (prev + 1) % activeImages.length : 0,
    );
  }, [activeImages]);

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) =>
      activeImages.length
        ? prev === 0
          ? activeImages.length - 1
          : prev - 1
        : 0,
    );
  }, [activeImages]);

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
          {/* ================= Oven Mitts ================= */}
          <div className="kitchen-area-section">
            <h2 className="kitchen-area-title">{t("ovenMitt.title")}</h2>

            <p className="kitchen-area-desc">{t("ovenMitt.description")}</p>

            <div className="kitchen-area-grid">
              {ovenMittImages.map((img, index) => (
                <div
                  key={index}
                  className="kitchen-area-card"
                  role="button"
                  tabIndex={0}
                  onClick={() => openModal(ovenMittImages, index, "ovenMitt")}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openModal(ovenMittImages, index, "ovenMitt");
                    }
                  }}
                  aria-label={t("ovenMitt.viewImage", {
                    number: index + 1,
                  })}
                >
                  <img
                    src={img}
                    alt={t("ovenMitt.imageAlt", {
                      number: index + 1,
                    })}
                  />

                  <div className="product-overlay">
                    <span className="product-title">{t("ovenMitt.title")}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ================= Pot Holders ================= */}
          <div className="kitchen-area-section">
            <h2 className="kitchen-area-title">{t("potHolder.title")}</h2>

            <p className="kitchen-area-desc">{t("potHolder.description")}</p>

            <div className="kitchen-area-grid">
              {potHolderImages.map((img, index) => (
                <div
                  key={index}
                  className="kitchen-area-card"
                  role="button"
                  tabIndex={0}
                  onClick={() => openModal(potHolderImages, index, "potHolder")}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openModal(potHolderImages, index, "potHolder");
                    }
                  }}
                  aria-label={t("potHolder.viewImage", {
                    number: index + 1,
                  })}
                >
                  <img
                    src={img}       
                    alt={t("potHolder.imageAlt", {
                      number: index + 1,
                    })}
                  />

                  <div className="product-overlay">
                    <span className="product-title">
                      {t("potHolder.title")}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= IMAGE MODAL ================= */}
      {isOpen && (
        <div
          className="image-modal"
          role="dialog"
          aria-modal="true"
          aria-label={t(`${activeCategory}.modalTitle`)}
          onClick={closeModal}
        >
          <button
            type="button"
            className="close-btn"
            onClick={closeModal}
            aria-label={t(`${activeCategory}.close`)}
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
            aria-label={t(`${activeCategory}.previous`)}
          >
            <FaChevronLeft />
          </button>

          <img
            src={activeImages[currentIndex]}
            className="modal-image"
            alt={t(`${activeCategory}.previewAlt`, {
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
            aria-label={t(`${activeCategory}.next`)}
          >
            <FaChevronRight />
          </button>
        </div>
      )}

      <Footer />
    </>
  );
};

export default OvenMitt;
