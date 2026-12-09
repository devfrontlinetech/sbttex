import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

import Header from "../layouts/header/header.jsx";
import Footer from "../layouts/footer/footer.jsx";

import "../../assets/css/page/certificate.css";

import isoImg from "../../assets/img/certificate/iso.png";
import gotsImg from "../../assets/img/certificate/gots.png";
import oekoImg from "../../assets/img/certificate/oeko-tex.png";
import sedexImg from "../../assets/img/certificate/sedex.png";
import bciImg from "../../assets/img/certificate/bci.png";
import wrapImg from "../../assets/img/certificate/wrap.png";

const certifications = [
  { key: "iso", image: isoImg },
  { key: "gots", image: gotsImg },
  { key: "oeko", image: oekoImg },
  { key: "sedex", image: sedexImg },
  { key: "bci", image: bciImg },
  { key: "wrap", image: wrapImg },
];

const Certifications = () => {
  const { t } = useTranslation();

  const tr = (key, fallback) => t(key, { defaultValue: fallback });

  return (
    <>
      <Header />

      <main className="certifications-page">
        <div className="certifications-container">
          {/* INTRO SECTION */}
          <motion.section
            className="certifications-intro"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="certifications-eyebrow">
              {tr("certifications.intro.eyebrow", "OUR STANDARDS & COMMITMENT")}
            </span>

            <h1>
              {tr("certifications.intro.headingLine1", "Certifications &")}{" "}
              <span>
                {tr("certifications.intro.headingLine2", "Compliance")}
              </span>
            </h1>

            <p>
              {tr(
                "certifications.intro.description",
                "We are committed to maintaining high standards across quality, sustainability, product safety, and ethical manufacturing. Our certifications reflect our focus on responsible textile production and customer confidence.",
              )}
            </p>
          </motion.section>

          {/* CERTIFICATIONS GRID */}
          <section className="certifications-grid">
            {certifications.map((item, index) => {
              const baseKey = `certifications.items.${item.key}`;

              const title = tr(`${baseKey}.title`, item.key);

              return (
                <motion.article
                  className="certification-item"
                  key={item.key}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: (index % 3) * 0.08,
                  }}
                  whileHover={{ y: -4 }}
                >
                  <div className="certification-logo">
                    <img
                      src={item.image}
                      alt={tr(`${baseKey}.imageAlt`, `${title} logo`)}
                    />
                  </div>

                  <div className="certification-content">
                    <h2>{title}</h2>
                    <p>{tr(`${baseKey}.description`, "")}</p>
                  </div>
                </motion.article>
              );
            })}
          </section>

          {/* FOOTER MESSAGE */}
          <motion.div
            className="certifications-footer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="certifications-footer-line" />

            <p>
              {tr(
                "certifications.footer.description",
                "Building trust through quality, responsible practices, and continuous commitment to our customers.",
              )}
            </p>
          </motion.div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default Certifications;
