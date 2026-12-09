import React from "react";
import { motion } from "framer-motion";

import Header from "../layouts/header/header.jsx";
import Footer from "../layouts/footer/footer.jsx";

import "../../assets/css/page/join-us.css";

const containerVariants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const JoinUs = () => {
  return (
    <>
      <Header />

      <main className="join-us-page">
        <motion.section
          className="join-us-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.span className="join-us-eyebrow" variants={itemVariants}>
            CAREER OPPORTUNITIES
          </motion.span>

          <motion.h1 className="join-us-title" variants={itemVariants}>
            Join Our Textile Team
          </motion.h1>

          <motion.p className="join-us-intro" variants={itemVariants}>
            Build your future with <strong>SBT TEX</strong>, where creativity,
            craftsmanship, and innovation come together to create quality
            textile products.
          </motion.p>

          <motion.div className="join-us-divider" variants={itemVariants} />

          <motion.p className="join-us-description" variants={itemVariants}>
            At SBT TEX, we take pride in manufacturing and exporting quality
            home furnishing textiles through innovation, precision, and skilled
            craftsmanship. Our success is driven by dedicated professionals who
            share our commitment to quality and customer satisfaction.
          </motion.p>

          <motion.p className="join-us-description" variants={itemVariants}>
            We welcome talented individuals interested in opportunities across
            production, quality control, design, merchandising, operations, and
            management. Whether you are an experienced professional or a
            motivated newcomer, we encourage you to explore a career with us.
          </motion.p>

          <motion.div className="join-us-contact" variants={itemVariants}>
            <h3>Interested in joining us?</h3>

            <p>Send your resume and a brief introduction to our team.</p>

            <motion.a
              href="mailto:info@sbttex.com?subject=Career%20Opportunity%20-%20SBT%20TEX"
              className="join-us-email"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
            >
              <span>info@sbttex.com</span>
            </motion.a>
          </motion.div>
        </motion.section>
      </main>

      <Footer />
    </>
  );
};

export default JoinUs;
