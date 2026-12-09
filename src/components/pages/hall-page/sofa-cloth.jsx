import { useEffect, useState, useCallback, useRef } from "react";
import { useTranslation } from "react-i18next";

import Header from "../../layouts/header/header.jsx";
import Footer from "../../layouts/footer/footer.jsx";
import "../../../assets/css/menu-pages/sofa.css";

/* Sofa Images */
import sofa1 from "../../../assets/img/landing/sofa-1.jpg";
import sofa2 from "../../../assets/img/landing/sofa-2.webp";
import sofa3 from "../../../assets/img/landing/sofa-3.jpg";
import sofa4 from "../../../assets/img/landing/sofa-4.webp";
import sofa5 from "../../../assets/img/landing/sofa-5.webp";
import sofa6 from "../../../assets/img/landing/sofa-6.webp";
import sofa7 from "../../../assets/img/landing/sofa-7.webp";
import sofa8 from "../../../assets/img/landing/sofa-8.jpg";

const sofaImages = [sofa1, sofa2, sofa3, sofa4, sofa5, sofa6, sofa7, sofa8];

const Sofacloth = () => {
  const { t } = useTranslation();

  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const modalRef = useRef(null);
  const previousFocusRef = useRef(null);
  const closeButtonRef = useRef(null);

  /* Open Modal */
  const openModal = (index) => {
    previousFocusRef.current = document.activeElement;
    setCurrentIndex(index);
    setIsOpen(true);
  };

  /* Close Modal */
  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  /* Next Image */
  const nextImage = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % sofaImages.length);
  }, []);

  /* Previous Image */
  const prevImage = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? sofaImages.length - 1 : prev - 1));
  }, []);

  /* Modal Focus Management */
  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        nextImage();
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        prevImage();
      }

      // Keep keyboard focus inside the modal
      if (event.key === "Tab" && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement?.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement?.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeModal, nextImage, prevImage]);

  /* Restore Focus After Modal Closes */
  useEffect(() => {
    if (isOpen) return;

    const previousElement = previousFocusRef.current;

    if (previousElement instanceof HTMLElement && previousElement.isConnected) {
      previousElement.focus();
    }
  }, [isOpen]);

  return (
    <>
      <Header />

      <main className="sofa-page">
        <div className="sofa-container">
          <h2 className="sofa-title">{t("sofa.title")}</h2>

          <p className="sofa-desc">{t("sofa.description")}</p>

          <div className="sofa-grid">
            {sofaImages.map((img, index) => (
              <button
                key={index}
                type="button"
                className="sofa-card"
                onClick={() => openModal(index)}
                aria-label={t("sofa.viewImage", {
                  number: index + 1,
                })}
              >
                <img
                  src={img}
                  alt={t("sofa.imageAlt", {
                    number: index + 1,
                  })}
                />

                <div className="product-overlay">
                  <span className="product-title">{t("sofa.title")}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </main>

      {/* IMAGE MODAL */}
      {isOpen && (
        <div
          className="image-modal"
          ref={modalRef}
          role="dialog"
          aria-modal="true"
          aria-label={t("sofa.modalTitle")}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeModal();
            }
          }}
        >
          <button
            ref={closeButtonRef}
            type="button"
            className="close-btn"
            onClick={closeModal}
            aria-label={t("sofa.close")}
          >
            ×
          </button>

          <button
            type="button"
            className="nav-btn prev"
            onClick={prevImage}
            aria-label={t("sofa.previous")}
          >
            ‹
          </button>

          <img
            src={sofaImages[currentIndex]}
            className="modal-image"
            alt={t("sofa.previewAlt", {
              number: currentIndex + 1,
            })}
          />

          <button
            type="button"
            className="nav-btn next"
            onClick={nextImage}
            aria-label={t("sofa.next")}
          >
            ›
          </button>
        </div>
      )}

      <Footer />
    </>
  );
};

export default Sofacloth;
