import { useEffect, useState, useCallback, useRef } from "react";
import { useTranslation } from "react-i18next";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";

import Header from "../../layouts/header/header.jsx";
import Footer from "../../layouts/footer/footer.jsx";

import "../../../assets/css/menu-pages/kitchen-area.css";

/* ================= Double Mittens Images ================= */

import doubleMitt1 from "../../../assets/img/kitchen/double-mitt-01.jpg";
import doubleMitt2 from "../../../assets/img/kitchen/double-mitt-02.jpg";
import doubleMitt3 from "../../../assets/img/kitchen/double-mitt-03.jpg";
import doubleMitt4 from "../../../assets/img/kitchen/double-mitt-04.jpg";
import doubleMitt5 from "../../../assets/img/kitchen/double-mitt-05.jpg";
import doubleMitt6 from "../../../assets/img/kitchen/double-mitt-06.jpg";
import doubleMitt7 from "../../../assets/img/kitchen/double-mitt-07.jpg";

const doubleMittenImages = [
  doubleMitt1,
  doubleMitt2,
  doubleMitt3,
  doubleMitt4,
  doubleMitt5,
  doubleMitt6,
  doubleMitt7,
];

/* ================= Double Mitten Component ================= */

const DoubleMitten = () => {
  const { t } = useTranslation();

  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  /* ================= Open Modal ================= */

  const openModal = (index) => {
    previousFocusRef.current = document.activeElement;
    setCurrentIndex(index);
    setIsOpen(true);
  };

  /* ================= Close Modal ================= */

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  /* ================= Next Image ================= */

  const nextImage = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % doubleMittenImages.length);
  }, []);

  /* ================= Previous Image ================= */

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) =>
      prev === 0 ? doubleMittenImages.length - 1 : prev - 1,
    );
  }, []);

  /* ================= Modal Effects ================= */

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const focusFrame = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    /* Keyboard Navigation */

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
          'button:not([disabled]), [tabindex="0"]',
        );

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (!firstElement || !lastElement) return;

        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      cancelAnimationFrame(focusFrame);

      document.body.style.overflow = previousOverflow;

      window.removeEventListener("keydown", handleKeyDown);

      /* Restore previous focus */

      if (previousFocusRef.current?.isConnected) {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, closeModal, nextImage, prevImage]);

  /* ================= Render ================= */

  return (
    <>
      <Header />

      {/* ================= Double Mitten Gallery ================= */}

      <section className="kitchen-area-page">
        <div className="kitchen-area-container">
          <h2 className="kitchen-area-title">{t("doubleMitten.title")}</h2>

          <p className="kitchen-area-desc">{t("doubleMitten.description")}</p>

          <div className="kitchen-area-grid">
            {doubleMittenImages.map((img, index) => (
              <div
                key={img}
                className="kitchen-area-card"
                role="button"
                tabIndex={0}
                onClick={() => openModal(index)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    openModal(index);
                  }
                }}
                aria-label={t("doubleMitten.viewImage", {
                  number: index + 1,
                })}
              >
                <img
                  src={img}
                  alt={t("doubleMitten.imageAlt", {
                    number: index + 1,
                  })}
                  loading="lazy"
                />

                {/* Hover Overlay */}

                <div className="product-overlay">
                  <span className="product-title">
                    {t("doubleMitten.title")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= Image Preview Modal ================= */}

      {isOpen && (
        <div
          ref={modalRef}
          className="image-modal"
          role="dialog"
          aria-modal="true"
          aria-label={t("doubleMitten.modalTitle")}
          onClick={closeModal}
        >
          {/* Close Button */}

          <button
            ref={closeButtonRef}
            type="button"
            className="close-btn"
            onClick={closeModal}
            aria-label={t("doubleMitten.close")}
          >
            <FaTimes aria-hidden="true" />
          </button>

          {/* Previous Button */}

          <button
            type="button"
            className="nav-btn prev"
            onClick={(event) => {
              event.stopPropagation();
              prevImage();
            }}
            aria-label={t("doubleMitten.previous")}
          >
            <FaChevronLeft aria-hidden="true" />
          </button>

          {/* Preview Image */}

          <img
            src={doubleMittenImages[currentIndex]}
            className="modal-image"
            alt={t("doubleMitten.previewAlt", {
              number: currentIndex + 1,
            })}
            onClick={(event) => event.stopPropagation()}
          />

          {/* Next Button */}

          <button
            type="button"
            className="nav-btn next"
            onClick={(event) => {
              event.stopPropagation();
              nextImage();
            }}
            aria-label={t("doubleMitten.next")}
          >
            <FaChevronRight aria-hidden="true" />
          </button>
        </div>
      )}

      <Footer />
    </>
  );
};

export default DoubleMitten;
