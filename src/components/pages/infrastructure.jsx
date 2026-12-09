import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

import {
  FaTint,
  FaCut,
  FaTh,
  FaPrint,
  FaStore,
  FaArrowRight,
  FaCheck,
} from "react-icons/fa";

import Header from "../layouts/header/header.jsx";
import Footer from "../layouts/footer/footer.jsx";

import "../../assets/css/page/infra.css";

import Infra01 from "../../assets/img/about/infra-01.jpg";
import Infra02 from "../../assets/img/about/infra-02.jpg";
import Infra03 from "../../assets/img/about/infra-03.jpg";
import Infra04 from "../../assets/img/about/infra-04.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const imageReveal = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

const infrastructureData = [
  {
    number: "01",
    key: "dyeing",
    image: Infra01,
    icon: FaTint,
    reverse: false,
  },
  {
    number: "02",
    key: "stitching",
    image: Infra02,
    icon: FaCut,
    reverse: true,
  },
  {
    number: "03",
    key: "weaving",
    image: Infra03,
    icon: FaTh,
    reverse: false,
  },
  {
    number: "04",
    key: "printing",
    image: Infra04,
    icon: FaPrint,
    reverse: true,
  },
];

const Infrastructure = () => {
  const { t } = useTranslation();

  const tr = (key, fallback) => t(key, { defaultValue: fallback });

  return (
    <>
      <Header />

      <div className="page-header-spacer">
        <main className="infrastructure-page">
          {/* INTRO SECTION */}
          <section className="infra-intro">
            <motion.div
              className="infra-intro-main"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
            >
              <span className="infra-eyebrow">
                <span className="infra-eyebrow-line" />
                {tr(
                  "infrastructure.intro.eyebrow",
                  "OUR MANUFACTURING STRENGTH",
                )}
              </span>

              <h1>
                {tr("infrastructure.intro.headingLine1", "Crafted with Care.")}
                <br />
                <span>
                  {tr(
                    "infrastructure.intro.headingLine2",
                    "Made with Purpose.",
                  )}
                </span>
              </h1>

              <p>
                {tr(
                  "infrastructure.intro.description",
                  "Located in Karur, Tamil Nadu, SBT TEX EXPORTS brings together essential textile processes, skilled workmanship and modern manufacturing practices to create quality home textile products for international markets.",
                )}
              </p>

              <a href="#infra-process" className="infra-intro-link">
                {tr("infrastructure.intro.explore", "Explore our capabilities")}{" "}
                <FaArrowRight />
              </a>
            </motion.div>

            <motion.div
              className="infra-intro-side"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={imageReveal}
            >
              <span className="infra-side-number">01 — 05</span>
              <div className="infra-side-mark">SBT</div>

              <p>
                {tr(
                  "infrastructure.intro.sideDescription",
                  "From fabric preparation to finished collections, every process contributes to the quality of the final product.",
                )}
              </p>

              <div className="infra-side-bottom">
                <span>
                  {tr(
                    "infrastructure.intro.manufacturing",
                    "TEXTILE MANUFACTURING",
                  )}
                </span>
                <span>
                  {tr("infrastructure.intro.location", "KARUR, INDIA")}
                </span>
              </div>
            </motion.div>
          </section>

          {/* PRODUCTION PROCESS SECTION */}
          <section className="infra-process" id="infra-process">
            <motion.div
              className="infra-section-heading"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <div>
                <span className="infra-eyebrow">
                  <span className="infra-eyebrow-line" />
                  {tr("infrastructure.process.eyebrow", "WHAT WE DO")}
                </span>

                <h2>
                  {tr("infrastructure.process.headingLine1", "Our Production")}
                  <span>
                    {" "}
                    {tr("infrastructure.process.headingLine2", "Processes")}
                  </span>
                </h2>
              </div>

              <p>
                {tr(
                  "infrastructure.process.description",
                  "A connected approach to textile manufacturing, where each stage plays an important role in delivering dependable quality.",
                )}
              </p>
            </motion.div>

            {infrastructureData.map((item) => {
              const Icon = item.icon;
              const baseKey = `infrastructure.process.items.${item.key}`;

              return (
                <motion.article
                  className={`infra-process-card ${
                    item.reverse ? "infra-reverse" : ""
                  }`}
                  key={item.number}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ staggerChildren: 0.12 }}
                >
                  <motion.div
                    className="infra-process-image"
                    variants={imageReveal}
                  >
                    <img
                      src={item.image}
                      alt={tr(
                        `${baseKey}.imageAlt`,
                        `${item.key} facility at SBT TEX`,
                      )}
                      loading="lazy"
                    />

                    <span className="infra-image-number">{item.number}</span>

                    <span className="infra-image-label">
                      SBT TEX <span>·</span>{" "}
                      {tr(`${baseKey}.title`, item.key).toUpperCase()}
                    </span>
                  </motion.div>

                  <motion.div
                    className="infra-process-content"
                    variants={fadeUp}
                  >
                    <div className="infra-content-top">
                      <span className="infra-process-tag">
                        <Icon />
                        {tr(`${baseKey}.tag`, "Manufacturing Excellence")}
                      </span>

                      <span className="infra-process-number">
                        {item.number} / 05
                      </span>
                    </div>

                    <h2>{tr(`${baseKey}.title`, item.key)}</h2>

                    <h3>{tr(`${baseKey}.subtitle`, "")}</h3>

                    <p>{tr(`${baseKey}.description`, "")}</p>

                    <div className="infra-process-footer">
                      <span className="infra-process-check">
                        <FaCheck />
                      </span>
                      <span>
                        {tr(
                          "infrastructure.process.quality",
                          "Quality in every stage",
                        )}
                      </span>
                    </div>
                  </motion.div>
                </motion.article>
              );
            })}
          </section>

          {/* SHOWROOM SECTION */}
          <motion.section
            className="infra-showroom"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.div
              className="infra-showroom-visual"
              variants={imageReveal}
            >
              <div className="showroom-decoration showroom-decoration-one" />
              <div className="showroom-decoration showroom-decoration-two" />

              <div className="showroom-visual-content">
                <span className="showroom-kicker">
                  {tr(
                    "infrastructure.showroom.kicker",
                    "THE SBT TEX COLLECTION",
                  )}
                </span>

                <FaStore className="showroom-store-icon" />

                <h3>
                  {tr(
                    "infrastructure.showroom.visualHeading",
                    "Made to Inspire.",
                  )}
                </h3>

                <p>
                  {tr(
                    "infrastructure.showroom.visualDescription",
                    "Home Textiles & Furnishing Collections",
                  )}
                </p>

                <span className="showroom-visual-number">05</span>
              </div>
            </motion.div>

            <motion.div className="infra-showroom-content" variants={fadeUp}>
              <span className="infra-eyebrow">
                <span className="infra-eyebrow-line" />
                {tr("infrastructure.showroom.eyebrow", "OUR COLLECTIONS")}
              </span>

              <span className="infra-process-number">05 / 05</span>

              <h2>
                {tr("infrastructure.showroom.headingLine1", "Discover Our")}
                <span>
                  {" "}
                  {tr("infrastructure.showroom.headingLine2", "Showroom")}
                </span>
              </h2>

              <p>
                {tr(
                  "infrastructure.showroom.description",
                  "Explore our range of home furnishing textiles, thoughtfully developed with attention to colour, texture, design and functionality. Our collections reflect our commitment to quality and contemporary home textile solutions.",
                )}
              </p>

              <a href="/products" className="infra-explore-btn">
                {tr("infrastructure.showroom.button", "Explore Products")}{" "}
                <FaArrowRight />
              </a>
            </motion.div>
          </motion.section>
        </main>
      </div>

      <Footer />
    </>
  );
};

export default Infrastructure;
