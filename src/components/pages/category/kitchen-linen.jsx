import React, { useState, useEffect, useCallback } from "react";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "../../../assets/css/cloths/gallery.css";

/* ================= Kitchen Images ================= */

/* Kitchen Towels */
import towel1 from "../../../assets/img/kitchen/kitchen-towel-1.jpg";
import towel2 from "../../../assets/img/kitchen/kitchen-towel-2.jpg";
import towel3 from "../../../assets/img/kitchen/kitchen-towel-3.jpg";
import towel4 from "../../../assets/img/kitchen/kitchen-towel-4.jpg";
import towel5 from "../../../assets/img/kitchen/kitchen-towel-5.jpg";
import towel6 from "../../../assets/img/kitchen/kitchen-towel-6.jpg";
import towel7 from "../../../assets/img/kitchen/kitchen-towel-7.jpg";
import towel8 from "../../../assets/img/kitchen/kitchen-towel-8.jpg";

/* Table Cloth */
import table1 from "../../../assets/img/kitchen/tablecloth-1.jpg";
import table2 from "../../../assets/img/kitchen/tablecloth-2.jpg";
import table3 from "../../../assets/img/kitchen/tablecloth-3.jpg";
import table4 from "../../../assets/img/kitchen/tablecloth-4.jpg";
import table5 from "../../../assets/img/landing/tablecloth-5.jpg";
import table6 from "../../../assets/img/landing/tablecloth-6.jpg";
import table7 from "../../../assets/img/landing/tablecloth-7.jpg";
import table8 from "../../../assets/img/landing/tablecloth-8.jpg";

/* Napkins */
import napkin1 from "../../../assets/img/kitchen/napkin-1.jpg";
import napkin2 from "../../../assets/img/kitchen/napkin-2.jpg";
import napkin3 from "../../../assets/img/kitchen/napkin-3.jpg";
import napkin4 from "../../../assets/img/kitchen/napkin-4.jpg";
import napkin5 from "../../../assets/img/kitchen/napkin-5.jpg";
import napkin6 from "../../../assets/img/kitchen/napkin-6.jpg";
import napkin7 from "../../../assets/img/kitchen/napkin-7.jpg";
import napkin8 from "../../../assets/img/kitchen/napkin-8.jpg";

/* Dish Towels */
import dish1 from "../../../assets/img/kitchen/dish-towel-1.jpg";
import dish2 from "../../../assets/img/kitchen/dish-towel-2.jpg";
import dish3 from "../../../assets/img/kitchen/dish-towel-3.jpg";
import dish4 from "../../../assets/img/kitchen/dish-towel-4.jpg";
import dish5 from "../../../assets/img/kitchen/dish-towel-5.jpg";
import dish6 from "../../../assets/img/kitchen/dish-towel-6.jpg";
import dish7 from "../../../assets/img/kitchen/dish-towel-7.jpg";
import dish8 from "../../../assets/img/kitchen/dish-towel-8.jpg";

/* Aprons */
import apron1 from "../../../assets/img/kitchen/apron-1.jpg";
import apron2 from "../../../assets/img/kitchen/apron-2.jpg";
import apron3 from "../../../assets/img/kitchen/apron-3.jpg";
import apron4 from "../../../assets/img/kitchen/apron-4.jpg";
import apron5 from "../../../assets/img/kitchen/apron-5.jpg";
import apron6 from "../../../assets/img/kitchen/apron-6.jpg";
import apron7 from "../../../assets/img/kitchen/apron-7.jpg";
import apron8 from "../../../assets/img/kitchen/apron-8.jpg";

/* Oven Mitts */
import mitt1 from "../../../assets/img/kitchen/oven-mitt-1.jpg";
import mitt2 from "../../../assets/img/kitchen/oven-mitt-2.jpg";
import mitt3 from "../../../assets/img/kitchen/oven-mitt-3.jpg";
import mitt4 from "../../../assets/img/kitchen/oven-mitt-4.jpg";
import mitt5 from "../../../assets/img/kitchen/oven-mitt-5.jpg";
import mitt6 from "../../../assets/img/kitchen/oven-mitt-6.jpg";
import mitt7 from "../../../assets/img/kitchen/oven-mitt-7.jpg";
import mitt8 from "../../../assets/img/kitchen/oven-mitt-8.jpg";

/* Kitchen Rugs */
import rug1 from "../../../assets/img/kitchen/kitchen-rug-1.jpg";
import rug2 from "../../../assets/img/kitchen/kitchen-rug-2.jpg";
import rug3 from "../../../assets/img/kitchen/kitchen-rug-3.jpg";
import rug4 from "../../../assets/img/kitchen/kitchen-rug-4.jpg";
import rug5 from "../../../assets/img/kitchen/kitchen-rug-5.jpg";
import rug6 from "../../../assets/img/kitchen/kitchen-rug-6.jpg";
import rug7 from "../../../assets/img/kitchen/kitchen-rug-7.jpg";
import rug8 from "../../../assets/img/kitchen/kitchen-rug-8.jpg";

/* ================= DATA ================= */

const kitchenLinenData = [
  {
    title: "Kitchen Towels",
    category: "Absorbent & Durable",
    images: [towel1, towel2, towel3, towel4, towel5, towel6, towel7, towel8],
  },
  {
    title: "Table Cloth",
    category: "Stylish Dining Essentials",
    images: [table1, table2, table3, table4, table5, table6, table7, table8],
  },
  {
    title: "Napkins",
    category: "Soft & Reusable",
    images: [
      napkin1,
      napkin2,
      napkin3,
      napkin4,
      napkin5,
      napkin6,
      napkin7,
      napkin8,
    ],
  },
  {
    title: "Dish Towels",
    category: "Everyday Kitchen Use",
    images: [dish1, dish2, dish3, dish4, dish5, dish6, dish7, dish8],
  },
  {
    title: "Aprons",
    category: "Comfortable & Protective",
    images: [apron1, apron2, apron3, apron4, apron5, apron6, apron7, apron8],
  },
  {
    title: "Oven Mitts",
    category: "Heat Resistant",
    images: [mitt1, mitt2, mitt3, mitt4, mitt5, mitt6, mitt7, mitt8],
  },
  {
    title: "Kitchen Rugs / Mats",
    category: "Anti-Slip & Easy Clean",
    images: [rug1, rug2, rug3, rug4, rug5, rug6, rug7, rug8],
  },
];

const KitchenLinen = () => {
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
        {kitchenLinenData.map((section, index) => (
          <div key={index} className="gallery-section">
            <h4>{section.title}</h4>
            <p className="section-category">{section.category}</p>

            <div className="gallery-grid">
              
              {section.images.map((img, i) => (
                <div
                  className="gallery-card"
                  key={i}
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

export default KitchenLinen;
