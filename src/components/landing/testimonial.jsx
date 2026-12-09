import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import {
  FaQuoteRight,
  FaStar,
  FaArrowLeft,
  FaArrowRight,
} from "react-icons/fa";

import "../../assets/css/landing/testimonial.css";

import user1 from "../../assets/img/testimonial/test-01.jpg";
import user2 from "../../assets/img/testimonial/test-02.jpg";
import user3 from "../../assets/img/testimonial/test-03.jpg";
import user4 from "../../assets/img/testimonial/test-04.jpg";
import user5 from "../../assets/img/testimonial/test-05.jpg";

const testimonialImages = [user1, user2, user3, user4, user5];

const Testimonial = () => {
  const { t } = useTranslation();

  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  const testimonials = t("testimonial.testimonials", {
    returnObjects: true,
  });

  const nextSlide = () => {
    setActive((prev) => (prev + 1) % testimonialImages.length);
  };

  const prevSlide = () => {
    setActive((prev) => (prev === 0 ? testimonialImages.length - 1 : prev - 1));
  };

  useEffect(() => {
    const section = sectionRef.current;

    if (!section || !("IntersectionObserver" in window)) {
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
      { threshold: 0.15 },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(nextSlide, 5000);

    return () => clearInterval(timer);
  }, [isPaused]);

  // Keep the active slide within range if translation data changes.
  useEffect(() => {
    if (active >= testimonialImages.length) {
      setActive(0);
    }
  }, [active]);

  return (
    <section
      className={`testimonial-section ${visible ? "testimonial-visible" : ""}`}
      ref={sectionRef}
    >
      <div className="testimonial-inner">
        {/* Heading */}
        <div className="testimonial-heading">
          <span className="testimonial-eyebrow">
            <span className="testimonial-eyebrow-line" />
            {t("testimonial.eyebrow")}
          </span>

          <h2>
            {t("testimonial.headingStart")}
            <span> {t("testimonial.headingHighlight")}</span>
          </h2>
        </div>

        <div className="testimonial-container">
          {/* Left Content */}
          <div className="testimonial-left">
            <span className="testimonial-label">{t("testimonial.label")}</span>

            <h3>
              {t("testimonial.trustedBy")}
              <br />
              <span>{t("testimonial.professionals")}</span>
            </h3>

            <p className="testimonial-description">
              {t("testimonial.description")}
            </p>

            <div className="testimonial-rating">
              <div
                className="testimonial-stars"
                aria-label={t("testimonial.ratingLabel")}
              >
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar key={star} />
                ))}
              </div>

              <span>{t("testimonial.ratingLabel")}</span>
            </div>

            <div className="testimonial-controls">
              <button
                type="button"
                className="testimonial-control"
                onClick={prevSlide}
                aria-label={t("testimonial.previous")}
              >
                <FaArrowLeft />
              </button>

              <button
                type="button"
                className="testimonial-control"
                onClick={nextSlide}
                aria-label={t("testimonial.next")}
              >
                <FaArrowRight />
              </button>
            </div>
          </div>

          {/* Right Content */}
          <div
            className="testimonial-right"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setIsPaused(false);
              }
            }}
          >
            <div className="testimonial-card-wrapper" aria-live="polite">
              {testimonialImages.map((img, index) => {
                const item = Array.isArray(testimonials)
                  ? testimonials[index]
                  : null;

                if (!item) return null;

                return (
                  <article
                    key={index}
                    className={`testimonial-card ${
                      index === active ? "active" : ""
                    }`}
                    aria-hidden={index !== active}
                  >
                    <div className="testimonial-quote-icon">
                      <FaQuoteRight />
                    </div>

                    <div className="testimonial-card-stars">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <FaStar key={star} />
                      ))}
                    </div>

                    <p className="testimonial-text">“{item.text}”</p>

                    <div className="testimonial-user">
                      <img src={img} alt={item.name} />

                      <div className="testimonial-user-info">
                        <h4>{item.name}</h4>
                        <span>{item.role}</span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Bottom Navigation */}
            <div className="testimonial-bottom">
              <span className="testimonial-count">
                <strong>{String(active + 1).padStart(2, "0")}</strong>

                <span>
                  / {String(testimonialImages.length).padStart(2, "0")}
                </span>
              </span>

              <div
                className="testimonial-dots"
                aria-label={t("testimonial.chooseTestimonial")}
              >
                {testimonialImages.map((img, index) => (
                  <button
                    key={index}
                    type="button"
                    className={`testimonial-dot ${
                      index === active ? "active" : ""
                    }`}
                    onClick={() => setActive(index)}
                    aria-label={`${t("testimonial.showTestimonial")} ${
                      index + 1
                    }`}
                    aria-pressed={index === active}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
