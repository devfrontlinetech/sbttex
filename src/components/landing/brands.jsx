import { useTranslation } from "react-i18next";
import { FaAsterisk } from "react-icons/fa";

import "../../assets/css/landing/brands.css";

const brands = [
  "Cotton Weave",
  "Silk Thread",
  "Linen Craft",
  "Denim Loom",
  "Velvet Textiles",
  "Wool & Warp",
  "Rayon Studio",
];

const Brand = () => {
  const { t } = useTranslation();

  const firstRow = [...brands, ...brands];
  const secondRow = [...brands].reverse();

  return (
    <section className="brand-section">
      <div className="brand-container">
        {/* Heading */}
        <div className="brand-heading">
          <span className="brand-eyebrow">{t("brand.eyebrow")}</span>

          <h2 className="brand-title">
            {t("brand.headingStart")} <span>{t("brand.headingHighlight")}</span>
          </h2>

          <p className="brand-description">{t("brand.description")}</p>
        </div>

        {/* Brand Marquee */}
        <div className="brand-motion">
          {/* First moving row */}
          <div className="brand-marquee brand-marquee-left">
            <div className="brand-track">
              {firstRow.map((brand, index) => (
                <div className="brand-word" key={`first-${index}`}>
                  <span>{brand}</span>
                  <FaAsterisk className="brand-icon" />
                </div>
              ))}
            </div>
          </div>

          {/* Second moving row */}
          <div className="brand-marquee brand-marquee-right">
            <div className="brand-track">
              {secondRow.map((brand, index) => (
                <div className="brand-word" key={`second-${index}`}>
                  <span>{brand}</span>
                  <FaAsterisk className="brand-icon" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Text */}
        <div className="brand-bottom-line">
          <span>{t("brand.bottomLeft")}</span>

          <span className="brand-line"></span>

          <span>{t("brand.bottomRight")}</span>
        </div>
      </div>
    </section>
  );
};

export default Brand;
