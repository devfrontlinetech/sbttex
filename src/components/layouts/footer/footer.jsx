import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import {
  FaArrowRight,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPinterestP,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

import "../../../assets/css/layout/footer.css";

import LightLogo from "../../../assets/img/logo/sbt-light-logo.png";
import DarkLogo from "../../../assets/img/logo/sbt-dark-logo.png";

/* FOOTER COMPONENT */

const Footer = () => {
  const { t } = useTranslation();

  const [email, setEmail] = useState("");
  const [isDark, setIsDark] = useState(false);

  const footerLinks = {
    products: [
      { key: "bedLinen", link: "/bed" },
      { key: "kitchenLinen", link: "/kitchen" },
      { key: "bathLinen", link: "/bath" },
      { key: "livingHall", link: "/living-hall" },
      { key: "allProducts", link: "/products" },
    ],

    about: [
      { key: "aboutUs", link: "/about" },
      { key: "infrastructure", link: "/infrastructure" },
      { key: "certifications", link: "/certifications" },
      { key: "contactUs", link: "/contact" },
      { key: "joinUs", link: "/join-us" },
    ],

    support: [
      { key: "shippingReturn", link: "/shipping-return" },
      { key: "privacyPolicy", link: "/privacy-policy" },
      { key: "termsConditions", link: "/terms-conditions" },
    ],
  };

  const contactInfo = [
    {
      icon: <FaMapMarkerAlt />,
      key: "address",
      value: t("footer.contact.addressValue"),
    },
    {
      icon: <FaPhoneAlt />,
      key: "phone",
      value: "99444 37147 – 99444 57147",
    },
    {
      icon: <FaEnvelope />,
      key: "email",
      value: "info@sbttex.com",
    },
  ];

  useEffect(() => {
    const detectTheme = () => {
      setIsDark(document.body.dataset.theme === "dark");
    };

    detectTheme();

    const observer = new MutationObserver(detectTheme);

    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      alert(t("footer.newsletter.emailRequired"));
      return;
    }

    // Demo submission only. Connect an API or email service before production.
    console.log("Subscribed Email:", email);

    setEmail("");
    alert(t("footer.newsletter.success"));
  };

  return (
    <footer className="footer">
      {/* MAIN FOOTER */}

      <div className="footer-container">
        {/* COMPANY INFORMATION */}

        <div className="footer-col footer-company">
          <Link
            to="/"
            className="footer-logo"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <img
              src={isDark ? DarkLogo : LightLogo}
              alt="SBT TEX"
              className="ftr-logo"
            />
          </Link>

          <p className="footer-description">
            {t("footer.company.description")}
          </p>

          <div className="footer-contact-list">
            {contactInfo.map((info) => (
              <div className="footer-contact-item" key={info.key}>
                <span className="footer-contact-icon">{info.icon}</span>

                <div>
                  <strong>{t(`footer.contact.${info.key}`)}</strong>

                  <p>{info.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PRODUCT LINKS */}

        <div className="footer-col">
          <h3 className="footer-heading">{t("footer.headings.products")}</h3>

          <ul className="footer-links">
            {footerLinks.products.map((item) => (
              <li key={item.key}>
                <Link to={item.link}>
                  <FaArrowRight />
                  {t(`footer.links.${item.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* ABOUT LINKS */}

        <div className="footer-col">
          <h3 className="footer-heading">{t("footer.headings.company")}</h3>

          <ul className="footer-links">
            {footerLinks.about.map((item) => (
              <li key={item.key}>
                <Link to={item.link}>
                  <FaArrowRight />
                  {t(`footer.links.${item.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* SUPPORT LINKS */}

        <div className="footer-col">
          <h3 className="footer-heading">
            {t("footer.headings.customerCare")}
          </h3>

          <ul className="footer-links">
            {footerLinks.support.map((item) => (
              <li key={item.key}>
                <Link to={item.link}>
                  <FaArrowRight />
                  {t(`footer.links.${item.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* NEWSLETTER */}

        <div className="footer-col newsletter">
          <span className="footer-newsletter-label">
            {t("footer.newsletter.label")}
          </span>

          <h3 className="footer-heading">{t("footer.newsletter.heading")}</h3>

          <p>{t("footer.newsletter.description")}</p>

          <form className="newsletter-box" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder={t("footer.newsletter.placeholder")}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              aria-label={t("footer.newsletter.emailLabel")}
            />

            <button type="submit" aria-label={t("footer.newsletter.subscribe")}>
              <FaArrowRight />
            </button>
          </form>

          <span className="newsletter-note">{t("footer.newsletter.note")}</span>

          {/* SOCIAL LINKS */}

          <div className="footer-socials">
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
            </a>

            <a
              href="https://www.pinterest.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Pinterest"
            >
              <FaPinterestP />
            </a>
          </div>
        </div>
      </div>

      {/* FOOTER BOTTOM */}

      <div className="footer-bottom">
        <p className="footer-copy">
          © {new Date().getFullYear()} {t("footer.bottom.copyright")}{" "}
          <a
            href="https://frontlinetechnologies.org/"
            target="_blank"
            rel="noreferrer"
            className="footer-design-credit"
          >
            Frontline
          </a>
        </p>

        <div className="footer-bottom-links">
          <Link to="/privacy-policy">{t("footer.bottom.privacy")}</Link>

          <span></span>

          <Link to="/terms-conditions">{t("footer.bottom.terms")}</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
