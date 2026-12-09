import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import "../../assets/css/landing/why-choose.css";
import whyImg from "../../assets/img/landing/why-choose-4.jpg";

const WhyChoose = () => {
  const { t } = useTranslation();

  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  // Get translated feature list
  const features = t("whyChoose.features", {
    returnObjects: true,
  });

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px",
      },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`why-section ${visible ? "why-visible" : ""}`}
      ref={sectionRef}
    >
      <div className="why-container">
        {/* Image Section */}
        <div className="why-image-wrap">
          <div className="why-image">
            <img src={whyImg} alt={t("whyChoose.imageAlt")} />
          </div>

          <div className="why-image-label">
            <span className="why-label-icon">✦</span>

            <div>
              <strong>{t("whyChoose.imageLabelTitle")}</strong>

              <span>{t("whyChoose.imageLabelSubtitle")}</span>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="why-content">
          <span className="why-eyebrow">
            <span className="why-eyebrow-line" />
            {t("whyChoose.eyebrow")}
          </span>

          <h2 className="why-title">
            {t("whyChoose.headingStart")}{" "}
            <span>{t("whyChoose.headingHighlight")}</span>
          </h2>

          <p className="why-desc">{t("whyChoose.description")}</p>

          {/* Features List */}
          <div className="why-list">
            {Array.isArray(features) &&
              features.map((item, index) => (
                <div
                  className="why-feature"
                  key={index}
                  style={{
                    "--feature-index": index,
                  }}
                >
                  <span className="why-check">✓</span>

                  <p>{item}</p>
                </div>
              ))}
          </div>

          {/* Bottom Text */}
          <div className="why-bottom-line">
            <span />

            <p>{t("whyChoose.bottomText")}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
