import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FaArrowRight } from "react-icons/fa";

import "../../assets/css/landing/product.css";

import p1 from "../../assets/img/products/p1.jpg";
import p2 from "../../assets/img/products/p2.jpg";
import p3 from "../../assets/img/products/p3.webp";
import p4 from "../../assets/img/products/p4.jpg";

const products = [
  {
    id: 1,
    img: p1,
    key: "bedLinen",
    size: "sbt-product-large",
    link: "/bed",
    number: "01",
  },
  {
    id: 2,
    img: p2,
    key: "kitchenLinen",
    size: "sbt-product-small",
    link: "/kitchen",
    number: "02",
  },
  {
    id: 3,
    img: p3,
    key: "bathLinen",
    size: "sbt-product-medium",
    link: "/bath",
    number: "03",
  },
  {
    id: 4,
    img: p4,
    key: "livingHall",
    size: "sbt-product-small",
    link: "/living-hall",
    number: "04",
  },
];

const Product = () => {
  const { t } = useTranslation();

  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`sbt-product-section ${visible ? "sbt-product-visible" : ""}`}
      id="product"
      ref={sectionRef}
    >
      {/* Heading */}
      <div className="sbt-product-heading">
        <div className="sbt-product-heading-left">
          <span className="sbt-product-eyebrow">
            <span className="sbt-product-eyebrow-line"></span>
            {t("product.eyebrow")}
          </span>

          <h2>
            {t("product.headingStart")}{" "}
            <span>{t("product.headingHighlight")}</span>
          </h2>
        </div>

        <p>{t("product.description")}</p>
      </div>

      {/* Product Grid */}
      <div className="sbt-product-grid">
        {products.map((item, index) => (
          <Link
            to={item.link}
            key={item.id}
            className={`sbt-product-card ${item.size}`}
            style={{ "--card-index": index }}
          >
            <img
              className="sbt-product-image"
              src={item.img}
              alt={t(`product.${item.key}.title`)}
            />

            <div className="sbt-product-shade"></div>

            <span className="sbt-product-number">{item.number}</span>

            {/* Hover Content */}
            <div className="sbt-product-overlay">
              <div className="sbt-product-info">
                <span className="sbt-product-subtitle">
                  {t(`product.${item.key}.subtitle`)}
                </span>

                <h3>{t(`product.${item.key}.title`)}</h3>
              </div>

              <span className="sbt-product-arrow">
                <FaArrowRight />
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Bottom */}
      <div className="sbt-product-bottom">
        <span className="sbt-product-bottom-text">
          {t("product.bottomText")}
        </span>

        <Link to="/products" className="sbt-product-explore">
          {t("product.exploreAll")}
          <FaArrowRight />
        </Link>
      </div>
    </section>
  );
};

export default Product;
