import { useEffect, useRef, useState } from "react";
import "../../assets/css/landing/about-one.css";
import aboutImg from "../../assets/img/about/about-01.png";

const AboutOne = () => {
  const wrapperRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect(); // only animate once
        }
      },
      {
        threshold: 0.3,
      },
    );

    if (wrapperRef.current) {
      observer.observe(wrapperRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="about-clean" id="about" ref={wrapperRef}>
      <div className="about-wrapper">
        {/* Text Content */}
        <div
          className={`about-text ${
            visible ? "slide-in-right" : "hidden-right"
          }`}
        >
          <h2>Our Story</h2>
          <p>
            Our Story Established in 2016, **SBT TEX** has grown into a
            leading manufacturer and exporter of premium home furnishing
            textiles. With a strong commitment to quality, innovation, and
            customer satisfaction, we specialize in a coordinated range of soft
            furnishings, floor coverings, and other home furnishing products.
            Over the years, we have built our reputation by combining creative
            designs, skilled craftsmanship, and reliable manufacturing standards
            to meet the evolving needs of customers across global markets. At
            SBT TEX, we continue to bring comfort, style, and quality to homes
            through our passion for textiles.
          </p>
          <p>
            <strong>
              We ensure durability, innovation, and customer satisfaction at
              every step.
            </strong>{" "}
          </p>
        </div>

        {/* Circular Image */}
        <div
          className={`about-image ${visible ? "slide-in-left" : "hidden-left"}`}
        >
          <img src={aboutImg} alt="Our Story" />
        </div>
      </div>
    </section>
  );
};

export default AboutOne;
