import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

import Header from "../../layouts/header/header.jsx";
import Footer from "../../layouts/footer/footer.jsx";
import "../../../assets/css/page/terms-conditions.css";

const TermsConditions = () => {
  const { t } = useTranslation();

  const sections = t("termsConditions.sections", {
    returnObjects: true,
  });

  return (
    <>
      <Header />

      <motion.div
        className="terms-container"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {t("termsConditions.title")}
        </motion.h1>

        <p className="intro">
          {t("termsConditions.intro.before")} <strong>SBT TEX</strong>
          {t("termsConditions.intro.after")}
        </p>

        {Array.isArray(sections) &&
          sections.map((section, index) => (
            <section key={index}>
              <h2>{section.heading}</h2>
              <p>{section.description}</p>
            </section>
          ))}
      </motion.div>

      <Footer />
    </>
  );
};

export default TermsConditions;
