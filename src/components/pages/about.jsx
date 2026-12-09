import React from "react";
import { useTranslation } from "react-i18next";

import Header from "../layouts/header/header.jsx";
import Footer from "../layouts/footer/footer.jsx";
import "../../assets/css/about/about.css";

import aboutImg from "../../assets/img/about/about-main.jpg";
import storyImg from "../../assets/img/about/our-story.jpg";
import missionImg from "../../assets/img/about/mission.jpg";
import visionImg from "../../assets/img/about/vision.jpg";
import qualityImg from "../../assets/img/about/quality.jpg";
import whyUsImg from "../../assets/img/about/why-us.jpg";

import { FaArrowRight, FaCheck, FaQuoteRight } from "react-icons/fa";

const About = () => {
  const { t } = useTranslation();

  // Safely retrieve translated arrays
  const getArray = (key, fallback) => {
    const value = t(key, { returnObjects: true });
    return Array.isArray(value) ? value : fallback;
  };

  // Product range
  const products = getArray("about.productRange.products", [
    "Table Linen",
    "Kitchen Linen",
    "Jute Bags",
    "Coir Mats",
    "Bed Linen",
    "Window Curtains",
    "Floor Coverings",
    "Terry Towels",
    "Bath Robes",
    "Furnishing Fabrics",
    "Cloth Bags",
    "Wind Socks",
    "Flags",
    "Hammocks",
    "Promotional Items",
  ]);

  // Specialized techniques
  const techniques = getArray("about.techniques.items", [
    {
      title: "Woven",
      description: "Plain weaves, Dobby and Jacquard techniques.",
    },
    {
      title: "Print",
      description: "Screen printing, Rotary printing and Transfer prints.",
    },
    {
      title: "Embroidery",
      description: "Chain stitch, Applique, Hand embroidery and Patchwork.",
    },
  ]);

  // Materials
  const materials = getArray("about.materials.materialsList", [
    "Cotton",
    "Polyester",
    "Linen",
    "Acrylic",
    "Silk",
  ]);

  // Fabric types
  const fabricTypes = getArray("about.materials.fabricTypes", [
    "Voile",
    "Organdy",
    "Denim",
    "Terry",
    "Leno",
    "Crepe",
  ]);

  // Finishing options
  const finishingOptions = getArray("about.materials.finishingOptions", [
    "Lace Attachment",
    "Beads Attachment",
    "Fringe Attachment",
    "Other Regular Finishes",
  ]);

  // Quality points
  const qualityPoints = getArray("about.quality.points", [
    "Stringent quality control at every production stage",
    "Raw material and yarn procurement inspection",
    "Colour fastness testing based on customer requirements",
    "SGS testing and verification",
    "Manual and machine-based quality testing",
    "Final product inspection before packing and shipment",
  ]);

  // Translation helper with English fallback
  const tr = (key, fallback) => t(key, { defaultValue: fallback });

  return (
    <>
      <Header />

      <main className="about-page">
        {/* HERO SECTION */}
        <section className="about-hero">
          <div className="about-container">
            <div className="about-hero-grid">
              <div className="about-hero-content">
                <span className="about-eyebrow">
                  <span className="about-eyebrow-line"></span>
                  {tr("about.hero.eyebrow", "ABOUT SBT TEX")}
                </span>

                <h1>
                  {tr("about.hero.headingLine1", "Creating Textiles.")}
                  <br />
                  {tr("about.hero.headingLine2", "Crafting Excellence.")}
                </h1>

                <p>
                  {tr(
                    "about.hero.description",
                    "Established in 2016, SBT TEX is a manufacturer and exporter of coordinated soft furnishings, floor coverings and home furnishing textiles. We combine professional craftsmanship, thoughtful design and quality-driven manufacturing to serve our customers.",
                  )}
                </p>

                <a href="#our-story" className="about-discover-btn">
                  {tr("about.hero.discoverStory", "Discover Our Story")}
                  <FaArrowRight />
                </a>

                <div className="about-hero-note">
                  <span>{tr("about.hero.year", "2016")}</span>
                  <span>
                    {tr(
                      "about.hero.journey",
                      "Our journey in textile manufacturing began.",
                    )}
                  </span>
                </div>
              </div>

              <div className="about-hero-visual">
                <div className="about-hero-image">
                  <img
                    src={aboutImg}
                    alt={tr(
                      "about.hero.imageAlt",
                      "SBT TEX textile manufacturing",
                    )}
                  />
                </div>

                <div className="about-image-caption">
                  <span>{tr("about.hero.experience", "OUR EXPERIENCE")}</span>
                  <strong>
                    {tr("about.hero.imageCaption", "Quality in Every Thread.")}
                  </strong>
                </div>

                <div className="about-vertical-text">
                  {tr(
                    "about.hero.verticalText",
                    "SBT TEX · TEXTILE EXCELLENCE",
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* COMPANY PROFILE */}
        <section className="about-story-section" id="our-story">
          <div className="about-container">
            <div className="about-story-grid">
              <div className="about-story-visual">
                <img
                  src={storyImg}
                  alt={tr(
                    "about.story.imageAlt",
                    "SBT TEX company and textile manufacturing",
                  )}
                />

                <div className="about-story-index">
                  <span>{tr("about.story.establishedYear", "2016")}</span>
                  <span>{tr("about.story.established", "ESTABLISHED")}</span>
                </div>
              </div>

              <div className="about-story-content">
                <span className="about-section-label">
                  {tr("about.story.label", "WHO WE ARE")}
                </span>

                <h2>
                  {tr(
                    "about.story.heading",
                    "A Passion for Textiles. A Commitment to Quality.",
                  )}
                </h2>

                <div className="about-heading-line"></div>

                <p>
                  {tr(
                    "about.story.paragraph1",
                    "SBT TEX was established in 2016. We are a professional manufacturer and exporter of coordinated lines of soft furnishings, floor coverings and other home furnishing textiles.",
                  )}
                </p>

                <p>
                  {tr(
                    "about.story.paragraph2",
                    "Our entire team is driven by one prime motto: customer satisfaction. From commercial support and customer follow-up to professionally managed design and quality control, every team member contributes to delivering dependable products and service.",
                  )}
                </p>

                <p>
                  {tr(
                    "about.story.paragraph3",
                    "Our trained design and quality control teams monitor merchandise at every stage, from raw material procurement to final shipment.",
                  )}
                </p>

                <div className="about-quote">
                  <FaQuoteRight />
                  <span>
                    {tr(
                      "about.story.quote",
                      "Customer satisfaction is the foundation of everything we create.",
                    )}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MANUFACTURING & DYEING */}
        <section className="about-purpose-section">
          <div className="about-container">
            <div className="about-section-heading">
              <span className="about-section-label">
                {tr("about.manufacturing.label", "OUR MANUFACTURING STRENGTH")}
              </span>

              <h2>
                {tr(
                  "about.manufacturing.heading",
                  "From Fabric to Finished Products",
                )}
              </h2>

              <p>
                {tr(
                  "about.manufacturing.description",
                  "Combining skilled people, manufacturing expertise and attention to detail to meet customer requirements.",
                )}
              </p>
            </div>

            <div className="about-purpose-grid">
              <article className="about-purpose-card">
                <div className="about-purpose-image">
                  <img
                    src={missionImg}
                    alt={tr(
                      "about.manufacturing.dyeing.imageAlt",
                      "SBT TEX dyeing facility",
                    )}
                  />
                  <span className="about-purpose-number">01</span>
                </div>

                <div className="about-purpose-content">
                  <span>
                    {tr(
                      "about.manufacturing.dyeing.category",
                      "IN-HOUSE FACILITY",
                    )}
                  </span>

                  <h3>
                    {tr(
                      "about.manufacturing.dyeing.title",
                      "Our Dyeing Facility",
                    )}
                  </h3>

                  <p>
                    {tr(
                      "about.manufacturing.dyeing.description",
                      "We have our own dyeing facility, managed by a trained and well-experienced team. Our facility helps us meet customer requirements while maintaining consistent production and quality standards.",
                    )}
                  </p>
                </div>
              </article>

              <article className="about-purpose-card">
                <div className="about-purpose-image">
                  <img
                    src={visionImg}
                    alt={tr(
                      "about.manufacturing.expertise.imageAlt",
                      "SBT TEX textile design and production",
                    )}
                  />
                  <span className="about-purpose-number">02</span>
                </div>

                <div className="about-purpose-content">
                  <span>
                    {tr(
                      "about.manufacturing.expertise.category",
                      "DESIGN & DEVELOPMENT",
                    )}
                  </span>

                  <h3>
                    {tr("about.manufacturing.expertise.title", "Our Expertise")}
                  </h3>

                  <p>
                    {tr(
                      "about.manufacturing.expertise.description",
                      "Our professionally trained design team works across different textile techniques, fabrics and finishes to develop products for both high-volume and exclusive high-end market segments.",
                    )}
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* PRODUCT RANGE */}
        <section className="about-quality-section">
          <div className="about-container">
            <div className="about-section-heading">
              <span className="about-section-label">
                {tr("about.productRange.label", "WHAT WE MANUFACTURE")}
              </span>

              <h2>{tr("about.productRange.heading", "Our Product Range")}</h2>

              <p>
                {tr(
                  "about.productRange.description",
                  "A coordinated collection of cotton home furnishings, made-ups and lifestyle textile products.",
                )}
              </p>
            </div>

            <div className="about-product-range-grid">
              {products.map((product, index) => (
                <div
                  className="about-product-range-item"
                  key={`${product}-${index}`}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{product}</h3>
                  <FaArrowRight />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SPECIALIZED TECHNIQUES */}
        <section className="about-purpose-section about-techniques-section">
          <div className="about-container">
            <div className="about-section-heading">
              <span className="about-section-label">
                {tr("about.techniques.label", "OUR CRAFTSMANSHIP")}
              </span>

              <h2>
                {tr("about.techniques.heading", "Specialized Techniques")}
              </h2>

              <p>
                {tr(
                  "about.techniques.description",
                  "We work with a variety of textile techniques to create distinctive designs, textures and finishes.",
                )}
              </p>
            </div>

            <div className="about-techniques-grid">
              {techniques.map((technique, index) => (
                <article
                  className="about-technique-card"
                  key={`${technique.title}-${index}`}
                >
                  <span className="about-technique-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3>{technique.title}</h3>

                  <p>{technique.description}</p>

                  <div className="about-technique-line"></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* MATERIALS & FINISHES */}
        <section className="about-materials-section">
          <div className="about-container">
            <div className="about-materials-grid">
              <div className="about-materials-content">
                <span className="about-section-label">
                  {tr("about.materials.label", "MATERIALS & FINISHES")}
                </span>

                <h2>
                  {tr(
                    "about.materials.heading",
                    "Versatility in Every Fabric.",
                  )}
                </h2>

                <p>
                  {tr(
                    "about.materials.description",
                    "Along with cotton, we use a range of materials to manufacture products suited to different customer requirements and applications.",
                  )}
                </p>

                <div className="about-material-group">
                  <h3>
                    {tr(
                      "about.materials.materialsHeading",
                      "Materials We Work With",
                    )}
                  </h3>

                  <div className="about-material-tags">
                    {materials.map((item, index) => (
                      <span key={`${item}-${index}`}>{item}</span>
                    ))}
                  </div>
                </div>

                <div className="about-material-group">
                  <h3>
                    {tr("about.materials.fabricTypesHeading", "Fabric Types")}
                  </h3>

                  <div className="about-material-tags">
                    {fabricTypes.map((item, index) => (
                      <span key={`${item}-${index}`}>{item}</span>
                    ))}
                  </div>
                </div>

                <div className="about-material-group">
                  <h3>
                    {tr(
                      "about.materials.finishingHeading",
                      "Finishing Options",
                    )}
                  </h3>

                  <div className="about-material-tags">
                    {finishingOptions.map((item, index) => (
                      <span key={`${item}-${index}`}>{item}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="about-materials-visual">
                <img
                  src={whyUsImg}
                  alt={tr(
                    "about.materials.imageAlt",
                    "Textile materials and fabric finishes",
                  )}
                />

                <div className="about-materials-caption">
                  <span>
                    {tr(
                      "about.materials.captionLabel",
                      "TEXTILE POSSIBILITIES",
                    )}
                  </span>
                  <strong>
                    {tr(
                      "about.materials.caption",
                      "Designed Around Your Needs.",
                    )}
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* QUALITY */}
        <section className="about-quality-section about-quality-final">
          <div className="about-container">
            <div className="about-quality-grid">
              <div className="about-quality-content">
                <span className="about-section-label">
                  {tr("about.quality.label", "OUR QUALITY COMMITMENT")}
                </span>

                <h2>
                  {tr("about.quality.heading", "Quality Is Our Promise.")}
                </h2>

                <p>
                  {tr(
                    "about.quality.paragraph1",
                    "Customer satisfaction has always been the motto behind our success. We follow stringent quality control methods at every stage of production, right from yarn procurement to final packing.",
                  )}
                </p>

                <p>
                  {tr(
                    "about.quality.paragraph2",
                    "During the dyeing stage, we test yarn for different kinds of colour fastness according to customer requirements. We also conduct testing through SGS. Manual and machine-based tests help ensure that every product meets the required quality standards.",
                  )}
                </p>

                <div className="about-quality-points">
                  {qualityPoints.map((point, index) => (
                    <div key={`${point}-${index}`}>
                      <FaCheck />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="about-quality-visual">
                <img
                  src={qualityImg}
                  alt={tr(
                    "about.quality.imageAlt",
                    "SBT TEX textile quality inspection",
                  )}
                />

                <div className="about-quality-overlay">
                  <span>
                    {tr("about.quality.overlayLabel", "QUALITY AT EVERY STAGE")}
                  </span>
                  <strong>
                    {tr("about.quality.overlayTitle", "From Yarn to Shipment.")}
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT CTA */}
        <section className="about-contact-section">
          <div className="about-container">
            <div className="about-contact-content">
              <span className="about-section-label">
                {tr("about.contact.label", "LET'S WORK TOGETHER")}
              </span>

              <h2>
                {tr(
                  "about.contact.heading",
                  "Looking for Quality Home Furnishing Textiles?",
                )}
              </h2>

              <p>
                {tr(
                  "about.contact.description",
                  "Get in touch with SBT TEX for your textile requirements. We look forward to serving you with quality products, competitive pricing and dependable delivery.",
                )}
              </p>

              <a href="/contact" className="about-discover-btn">
                {tr("about.contact.button", "Contact Our Team")}
                <FaArrowRight />
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default About;
