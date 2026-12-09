import { useEffect, useState, useCallback, useRef } from "react";
import { useTranslation } from "react-i18next";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";

import Header from "../../layouts/header/header.jsx";
import Footer from "../../layouts/footer/footer.jsx";
import "../../../assets/css/menu-pages/bed-area.css";

/* Blankets / Comforters */
import blanket1 from "../../../assets/img/bed/blanket-1.jpg";
import blanket2 from "../../../assets/img/bed/blanket-2.jpg";
import blanket3 from "../../../assets/img/bed/blanket-3.jpg";
import blanket4 from "../../../assets/img/bed/blanket-4.jpg";
import blanket5 from "../../../assets/img/bed/blanket-5.jpg";
import blanket6 from "../../../assets/img/bed/blanket-6.jpg";
import blanket7 from "../../../assets/img/bed/blanket-2.jpg";
import blanket8 from "../../../assets/img/bed/blanket-3.jpg";

const blanketImages = [
  blanket1,
  blanket2,
  blanket3,
  blanket4,
  blanket5,
  blanket6,
  blanket7,
  blanket8,
];

const Blankets = () => {
  const { t } = useTranslation();

  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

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
    setCurrentIndex((prev) => (prev + 1) % blanketImages.length);
  }, []);

  /* Previous Image */
  const prevImage = useCallback(() => {
    setCurrentIndex((prev) =>
      prev === 0 ? blanketImages.length - 1 : prev - 1,
    );
  }, []);

  /* Keyboard Navigation and Focus Management */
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

      /* Keep keyboard focus inside modal */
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

  /* Restore Focus When Modal Closes */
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

      {/* Blankets Page */}
      <main className="bed-area-page">
        <div className="bed-area-container">
          <h2 className="bed-area-title">{t("blankets.title")}</h2>

          <p className="bed-area-desc">{t("blankets.description")}</p>

          <div className="bed-area-grid">
            {blanketImages.map((img, index) => (
              <button
                key={index}
                type="button"
                className="bed-area-card"
                onClick={() => openModal(index)}
                aria-label={t("blankets.viewImage", {
                  number: index + 1,
                })}
              >
                <img
                  src={img}
                  alt={t("blankets.imageAlt", {
                    number: index + 1,
                  })}
                />

                <div className="product-overlay">
                  <span className="product-title">{t("blankets.title")}</span>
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
          aria-label={t("blankets.modalTitle")}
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
            aria-label={t("blankets.close")}
          >
            <FaTimes />
          </button>

          <button
            type="button"
            className="nav-btn prev"
            onClick={prevImage}
            aria-label={t("blankets.previous")}
          >
            <FaChevronLeft />
          </button>

          <img
            src={blanketImages[currentIndex]}
            className="modal-image"
            alt={t("blankets.previewAlt", {
              number: currentIndex + 1,
            })}
          />

          <button
            type="button"
            className="nav-btn next"
            onClick={nextImage}
            aria-label={t("blankets.next")}
          >
            <FaChevronRight />
          </button>
        </div>
      )}

      <Footer />
    </>
  );
};

export default Blankets;
