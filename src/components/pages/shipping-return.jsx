import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

import Header from "../layouts/header/header.jsx";
import Footer from "../layouts/footer/footer.jsx";
import "../../assets/css/page/shipping.css";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const ShippingReturn = () => {
  const { t } = useTranslation();

  const sections = t("shippingReturn.sections", {
    returnObjects: true,
  });

  return (
    <>
      <Header />

      <motion.div
        className="shipping-container"
        initial="hidden"
        animate="visible"
      >
        <motion.h1 variants={fadeUp}>{t("shippingReturn.title")}</motion.h1>

        <motion.p className="intro" variants={fadeUp}>
          {t("shippingReturn.intro.before")} <strong>SBT TEX</strong>
          {t("shippingReturn.intro.after")}
        </motion.p>

        {Array.isArray(sections) &&
          sections.map((section, index) => (
            <motion.section
              key={section.key}
              variants={fadeUp}
              custom={index + 1}
            >
              <h2>{section.heading}</h2>

              {section.items ? (
                <ul>
                  {section.items.map((item, itemIndex) => (
                    <li key={itemIndex}>
                      <strong>{item.label}: </strong>
                      {item.description}
                    </li>
                  ))}
                </ul>
              ) : (
                <p>
                  {section.description}{" "}
                  <Link to="/contact">
                    <span className="contact-link">
                      {t("shippingReturn.contactLink")}
                    </span>
                  </Link>
                </p>
              )}
            </motion.section>
          ))}
      </motion.div>

      <Footer />
    </>
  );
};

export default ShippingReturn;
