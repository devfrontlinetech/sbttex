import React, { useState, useEffect, useCallback } from "react";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";

import "../../../assets/css/cloths/gallery.css";

/* ================= Sofa images ================= */
import sofa1 from "../../../assets/img/landing/sofa-1.jpg";
import sofa2 from "../../../assets/img/landing/sofa-2.webp";
import sofa3 from "../../../assets/img/landing/sofa-3.jpg";
import sofa4 from "../../../assets/img/landing/sofa-4.webp";
import sofa5 from "../../../assets/img/landing/sofa-5.webp";
import sofa6 from "../../../assets/img/landing/sofa-6.webp";
import sofa7 from "../../../assets/img/landing/sofa-7.webp";
import sofa8 from "../../../assets/img/landing/sofa-8.jpg";

/* ================= Chair images ================= */
import chair1 from "../../../assets/img/landing/chair-1.jpg";
import chair2 from "../../../assets/img/landing/chair-2.jpg";
import chair3 from "../../../assets/img/landing/chair-3.jpg";
import chair4 from "../../../assets/img/landing/chair-4.jpg";
import chair5 from "../../../assets/img/landing/chair-5.jpg";
import chair6 from "../../../assets/img/landing/chair-6.jpg";
import chair7 from "../../../assets/img/landing/chair-7.jpg";
import chair8 from "../../../assets/img/landing/chair-8.jpg";

/* ================= Door Mat images ================= */
import doorMat1 from "../../../assets/img/landing/doormat-1.jpg";
import doorMat2 from "../../../assets/img/landing/doormat-2.jpg";
import doorMat3 from "../../../assets/img/landing/doormat-3.jpg";
import doorMat4 from "../../../assets/img/landing/doormat-4.jpg";
import doorMat5 from "../../../assets/img/landing/doormat-5.jpg";
import doorMat6 from "../../../assets/img/landing/doormat-6.jpg";
import doorMat7 from "../../../assets/img/landing/doormat-7.jpg";
import doorMat8 from "../../../assets/img/landing/doormat-8.jpg";

/* ================= Curtain images ================= */
import curtain1 from "../../../assets/img/landing/curtain-1.jpg";
import curtain2 from "../../../assets/img/landing/curtain-2.jpg";
import curtain3 from "../../../assets/img/landing/curtain-3.jpg";
import curtain4 from "../../../assets/img/landing/curtain-4.jpg";
import curtain5 from "../../../assets/img/landing/curtain-5.jpg";
import curtain6 from "../../../assets/img/landing/curtain-6.jpg";
import curtain7 from "../../../assets/img/landing/curtain-7.jpg";
import curtain8 from "../../../assets/img/landing/curtain-8.jpg";

/* ================= Cushion images ================= */
import cushion1 from "../../../assets/img/landing/cushion-1.jpg";
import cushion2 from "../../../assets/img/landing/cushion-2.jpg";
import cushion3 from "../../../assets/img/landing/cushion-3.jpg";
import cushion4 from "../../../assets/img/landing/cushion-4.jpg";
import cushion5 from "../../../assets/img/landing/cushion-5.jpg";
import cushion6 from "../../../assets/img/landing/cushion-6.jpg";
import cushion7 from "../../../assets/img/landing/cushion-7.jpg";
import cushion8 from "../../../assets/img/landing/cushion-8.jpg";

/* ================= Table Cloth images ================= */
import table1 from "../../../assets/img/landing/tablecloth-1.jpg";
import table2 from "../../../assets/img/landing/tablecloth-2.jpg";
import table3 from "../../../assets/img/landing/tablecloth-3.jpg";
import table4 from "../../../assets/img/landing/tablecloth-4.jpg";
import table5 from "../../../assets/img/landing/tablecloth-5.jpg";
import table6 from "../../../assets/img/landing/tablecloth-6.jpg";
import table7 from "../../../assets/img/landing/tablecloth-7.jpg";
import table8 from "../../../assets/img/landing/tablecloth-8.jpg";

/* ================= Carpet / Rug images ================= */
import carpet1 from "../../../assets/img/landing/carpet-1.jpg";
import carpet2 from "../../../assets/img/landing/carpet-2.jpg";
import carpet3 from "../../../assets/img/landing/carpet-3.jpg";
import carpet4 from "../../../assets/img/landing/carpet-4.jpg";
import carpet5 from "../../../assets/img/landing/carpet-5.jpg";
import carpet6 from "../../../assets/img/landing/carpet-6.jpg";
import carpet7 from "../../../assets/img/landing/carpet-7.jpg";
import carpet8 from "../../../assets/img/landing/carpet-8.jpg";

/* ================= DATA ================= */
const livingHallData = [
  {
    title: "Sofa Cloth",
    category: "Upholstery Fabric",
    images: [sofa1, sofa2, sofa3, sofa4, sofa5, sofa6, sofa7, sofa8],
  },
  {
    title: "Chair Cloth",
    category: "Upholstery Fabric",
    images: [chair1, chair2, chair3, chair4, chair5, chair6, chair7, chair8],
  },
  {
    title: "Door Mat",
    category: "Floor Covering Textile",
    images: [
      doorMat1,
      doorMat2,
      doorMat3,
      doorMat4,
      doorMat5,
      doorMat6,
      doorMat7,
      doorMat8,
    ],
  },
  {
    title: "Curtains",
    category: "Drapery Fabric",
    images: [
      curtain1,
      curtain2,
      curtain3,
      curtain4,
      curtain5,
      curtain6,
      curtain7,
      curtain8,
    ],
  },
  {
    title: "Cushion Covers",
    category: "Soft Furnishing Fabric",
    images: [
      cushion1,
      cushion2,
      cushion3,
      cushion4,
      cushion5,
      cushion6,
      cushion7,
      cushion8,
    ],
  },
  {
    title: "Table Cloth",
    category: "Home Furnishing Fabric",
    images: [table1, table2, table3, table4, table5, table6, table7, table8],
  },
  {
    title: "Carpet / Rug",
    category: "Floor Textile",
    images: [
      carpet1,
      carpet2,
      carpet3,
      carpet4,
      carpet5,
      carpet6,
      carpet7,
      carpet8,
    ],
  },
];

const LivingHall = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentImages, setCurrentImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openModal = (images, index) => {
    setCurrentImages(images);
    setCurrentIndex(index);
    setIsOpen(true);
  };

  const closeModal = () => setIsOpen(false);

  const nextImage = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % currentImages.length);
  }, [currentImages]);

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) =>
      prev === 0 ? currentImages.length - 1 : prev - 1,
    );
  }, [currentImages]);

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
    <section className="gallery-page">
      <div className="gallery-content">
        {livingHallData.map((section, index) => (
          <div key={index} className="gallery-section">
            <h4>{section.title}</h4>
            <p className="section-category">{section.category}</p>

            <div className="gallery-grid">
              {section.images.map((img, i) => (
                <div
                  key={i}
                  className="gallery-card"
                  onClick={() => openModal(section.images, i)}
                >
                  <img src={img} alt={`${section.title} ${i + 1}`} />

                  <div className="product-overlay">
                    <span className="product-title">{section.title}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {isOpen && (
        <div className="image-modal">
          <span className="close-btn" onClick={closeModal}>
            <FaTimes />
          </span>

          <button className="nav-btn prev" onClick={prevImage}>
            <FaChevronLeft />
          </button>

          <img
            src={currentImages[currentIndex]}
            className="modal-image"
            alt="Preview"
          />

          <button className="nav-btn next" onClick={nextImage}>
            <FaChevronRight />
          </button>
        </div>
      )}
    </section>
  );
};

export default LivingHall;
