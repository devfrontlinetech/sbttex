import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

import "../../assets/css/landing/hero.css";

import slide1 from "../../assets/img/hero-section/slide-1.jpg";
import slide2 from "../../assets/img/hero-section/slide-2.jpg";
import slide3 from "../../assets/img/hero-section/slide-3.jpg";

const slides = [
  {
    img: slide3,
    key: "slide1",
    number: "01",
  },
  {
    img: slide2,
    key: "slide2",
    number: "02",
  },
  {
    img: slide1,
    key: "slide3",
    number: "03",
  },
];

const Hero = () => {
  const { t } = useTranslation();

  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero-container">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          className={`hero-slide ${index === currentSlide ? "active" : ""}`}
          key={slide.number}
          aria-hidden={index !== currentSlide}
        >
          <img
            src={slide.img}
            alt={`SBT Textiles - ${t(`hero.${slide.key}.title`)}`}
            className="hero-image"
          />

          <div className="hero-overlay" />

          <div className="hero-content">
            <div className="hero-text-wrapper">
              <span className="hero-eyebrow">
                <span className="hero-eyebrow-line" />
                {t(`hero.${slide.key}.eyebrow`)}
              </span>

              <h1 key={`title-${index}`}>{t(`hero.${slide.key}.title`)}</h1>
              <p key={`text-${index}`}>{t(`hero.${slide.key}.text`)}</p>

              <a href="/about" className="hero-cta">
                {t("hero.discoverStory")}
                <FaArrowRight />
              </a>
            </div>
          </div>

          <div className="hero-bottom-info"> 
            <span>{t("hero.bottomInfo")}</span>

            <span>
              0{index + 1} / 0{slides.length}
            </span>
          </div>
        </div>
      ))}

      {/* Navigation */}
      <div className="hero-navigation">
        <button
          type="button"
          onClick={prevSlide}
          aria-label={t("hero.previousSlide")}
        >
          <FaArrowLeft />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label={t("hero.nextSlide")}
        >
          <FaArrowRight />
        </button>
      </div>

      {/* Slide indicators */}
      <div className="hero-pagination">
        {slides.map((slide, index) => (
          <button
            key={slide.number}
            type="button"
            className={`hero-dot ${currentSlide === index ? "active" : ""}`}
            onClick={() => setCurrentSlide(index)}
            aria-label={`${t("hero.goToSlide")} ${index + 1}`}
            aria-current={currentSlide === index ? "true" : undefined}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
