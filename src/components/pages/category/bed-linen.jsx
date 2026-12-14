import React, { useState, useEffect, useCallback } from "react";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "../../../assets/css/cloths/gallery.css";

/* ================= Bed Linen Images ================= */

/* Bed Sheets */
import bed1 from "../../../assets/img/bed/bed-sheet-1.jpg";
import bed2 from "../../../assets/img/bed/bed-sheet-2.jpg";
import bed3 from "../../../assets/img/bed/bed-sheet-3.jpg";
import bed4 from "../../../assets/img/bed/bed-sheet-4.jpg";
import bed5 from "../../../assets/img/bed/bed-sheet-5.jpg";
import bed6 from "../../../assets/img/bed/bed-sheet-6.jpg";
import bed7 from "../../../assets/img/bed/bed-sheet-7.jpg";
import bed8 from "../../../assets/img/bed/bed-sheet-8.jpg";

/* Pillow Covers */
import pillow1 from "../../../assets/img/bed/pillow-1.jpg";
import pillow2 from "../../../assets/img/bed/pillow-2.jpg";
import pillow3 from "../../../assets/img/bed/pillow-3.jpg";
import pillow4 from "../../../assets/img/bed/pillow-4.jpg";
import pillow5 from "../../../assets/img/bed/pillow-5.jpg";
import pillow6 from "../../../assets/img/bed/pillow-6.jpg";
import pillow7 from "../../../assets/img/bed/pillow-7.jpg";
import pillow8 from "../../../assets/img/bed/pillow-8.jpg";

/* Duvet Covers */
import duvet1 from "../../../assets/img/bed/duvet-1.jpg";
import duvet2 from "../../../assets/img/bed/duvet-2.jpg";
import duvet3 from "../../../assets/img/bed/duvet-3.jpg";
import duvet4 from "../../../assets/img/bed/duvet-4.jpg";
import duvet5 from "../../../assets/img/bed/duvet-5.jpg";
import duvet6 from "../../../assets/img/bed/duvet-6.jpg";
import duvet7 from "../../../assets/img/bed/duvet-7.jpg";
import duvet8 from "../../../assets/img/bed/duvet-8.jpg";

/* Blankets */
import blanket1 from "../../../assets/img/bed/blanket-1.jpg";
import blanket2 from "../../../assets/img/bed/blanket-2.jpg";
import blanket3 from "../../../assets/img/bed/blanket-3.jpg";
import blanket4 from "../../../assets/img/bed/blanket-4.jpg";
import blanket5 from "../../../assets/img/bed/blanket-5.jpg";
import blanket6 from "../../../assets/img/bed/blanket-6.jpg";
import blanket7 from "../../../assets/img/bed/blanket-2.jpg";
import blanket8 from "../../../assets/img/bed/blanket-3.jpg";

/* Mosquito Nets */
import nets1 from "../../../assets/img/bed/net-1.jpg";
import nets2 from "../../../assets/img/bed/net-2.jpg";
import nets3 from "../../../assets/img/bed/net-3.jpg";
import nets4 from "../../../assets/img/bed/net-3.jpg";
import nets5 from "../../../assets/img/bed/net-5.jpg";
import nets6 from "../../../assets/img/bed/net-1.jpg";
import nets7 from "../../../assets/img/bed/net-2.jpg";
import nets8 from "../../../assets/img/bed/net-8.jpg";

/* ================= DATA ================= */

const bedLinenData = [
  {
    title: "Bed Sheets",
    category: "Soft & Breathable",
    images: [bed1, bed2, bed3, bed4, bed5, bed6, bed7, bed8],
  },
  {
    title: "Pillow Covers",
    category: "Comfortable & Stylish",
    images: [
      pillow1,
      pillow2,
      pillow3,
      pillow4,
      pillow5,
      pillow6,
      pillow7,
      pillow8,
    ],
  },
  {
    title: "Duvet Covers",
    category: "Premium & Cozy",
    images: [duvet1, duvet2, duvet3, duvet4, duvet5, duvet6, duvet7, duvet8],
  },
  {
    title: "Blankets / Comforters",
    category: "Warm & Luxurious",
    images: [
      blanket1,
      blanket2,
      blanket3,
      blanket4,
      blanket5,
      blanket6,
      blanket7,
      blanket8,
    ],
  },
  {
    title: "Mosquito Nets",
    category: "Protective & Breathable",
    images: [nets1, nets2, nets3, nets4, nets5, nets6, nets7, nets8],
  },
];

const BedLinen = () => {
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
        {bedLinenData.map((section, index) => (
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

export default BedLinen;
