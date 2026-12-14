import React, { useState, useEffect, useCallback } from "react";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "../../../assets/css/cloths/gallery.css";

/* ================= Bath Linen Images ================= */

/* Towels */
import towel1 from "../../../assets/img/bath/towel-1.jpg";
import towel2 from "../../../assets/img/bath/towel-2.jpg";
import towel3 from "../../../assets/img/bath/towel-3.jpg";
import towel4 from "../../../assets/img/bath/towel-4.jpg";
import towel5 from "../../../assets/img/bath/towel-5.jpg";
import towel6 from "../../../assets/img/bath/towel-3.jpg";
import towel7 from "../../../assets/img/bath/towel-7.jpg";
import towel8 from "../../../assets/img/bath/towel-8.jpg";

/* Bath Mats */
import mat1 from "../../../assets/img/bath/mat-1.jpg";
import mat2 from "../../../assets/img/bath/mat-6.jpg";
import mat3 from "../../../assets/img/bath/mat-3.jpg";
import mat4 from "../../../assets/img/bath/mat-4.jpg";
import mat5 from "../../../assets/img/bath/mat-5.jpg";
import mat6 from "../../../assets/img/bath/mat-6.jpg";
import mat7 from "../../../assets/img/bath/mat-7.jpg";
import mat8 from "../../../assets/img/bath/mat-8.jpg";

/* Bathrobes */
import robe1 from "../../../assets/img/bath/robe-1.jpg";
import robe2 from "../../../assets/img/bath/robe-2.jpg";
import robe3 from "../../../assets/img/bath/robe-3.jpg";
import robe4 from "../../../assets/img/bath/robe-2.jpg";
import robe5 from "../../../assets/img/bath/robe-5.jpg";
import robe6 from "../../../assets/img/bath/robe-6.jpg";
import robe7 from "../../../assets/img/bath/robe-1.jpg";
import robe8 from "../../../assets/img/bath/robe-8.jpg";

/* Shower Curtains */
import curtain1 from "../../../assets/img/bath/curtain-1.jpg";
import curtain2 from "../../../assets/img/bath/curtain-2.jpg";
import curtain3 from "../../../assets/img/bath/curtain-3.jpg";
import curtain4 from "../../../assets/img/bath/curtain-4.jpg";
import curtain5 from "../../../assets/img/bath/curtain-4.jpg";
import curtain6 from "../../../assets/img/bath/curtain-3.jpg";
import curtain7 from "../../../assets/img/bath/curtain-1.jpg";
import curtain8 from "../../../assets/img/bath/curtain-2.jpg";

/* Beach Towels */
import beach1 from "../../../assets/img/bath/beach-towel-1.jpg";
import beach2 from "../../../assets/img/bath/beach-towel-2.jpg";
import beach3 from "../../../assets/img/bath/beach-towel-3.jpg";
import beach4 from "../../../assets/img/bath/beach-towel-4.jpg";

/* Beach Beds */
import beachbed1 from "../../../assets/img/bath/beach-bed-1.jpg";
import beachbed2 from "../../../assets/img/bath/beach-bed-2.jpg";
import beachbed3 from "../../../assets/img/bath/beach-bed-3.jpg";
import beachbed4 from "../../../assets/img/bath/beach-bed-4.jpg";
import beachbed5 from "../../../assets/img/bath/beach-bed-5.jpg";
import beachbed6 from "../../../assets/img/bath/beach-bed-6.jpg";
import beachbed7 from "../../../assets/img/bath/beach-bed-7.jpg";
import beachbed8 from "../../../assets/img/bath/beach-bed-8.jpg";

/* ================= DATA ================= */

const bathLinenData = [
  {
    title: "Bath Towels",
    category: "Soft, Absorbent & Plush",
    images: [towel1, towel2, towel3, towel4, towel5, towel6, towel7, towel8],
  },
  {
    title: "Bath Mats",
    category: "Anti-Slip & Comfortable",
    images: [mat1, mat2, mat3, mat4, mat5, mat6, mat7, mat8],
  },
  {
    title: "Bathrobes",
    category: "Luxurious & Cozy",
    images: [robe1, robe2, robe3, robe4, robe5, robe6, robe7, robe8],
  },
  {
    title: "Shower Curtains",
    category: "Waterproof & Stylish",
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
    title: "Beach Towels",
    category: "Vibrant & Quick-Drying",
    images: [beach1, beach2, beach3, beach4],
  },
  {
    title: "Beach Beds",
    category: "Comfortable & Portable",
    images: [
      beachbed1,
      beachbed2,
      beachbed3,
      beachbed4,
      beachbed5,
      beachbed6,
      beachbed7,
      beachbed8,
    ],
  },
];

const BathLinen = () => {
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
        {bathLinenData.map((section, index) => (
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

export default BathLinen;
