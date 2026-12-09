import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaArrowRight,
  FaWhatsapp,
} from "react-icons/fa";

import Header from "../layouts/header/header.jsx";
import Footer from "../layouts/footer/footer.jsx";
import "../../assets/css/page/contact.css";

const Contact = () => {
  const { t } = useTranslation();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Demo submission only. Connect an API or email service before production.
    console.log("Contact Form Data:", formData);
    alert(t("contact.form.success"));

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <>
      <Header />

      <main className="contact-page">
        <div className="contact-container">
          {/* Page Heading */}
          <section className="contact-heading">
            <span className="contact-eyebrow">{t("contact.hero.eyebrow")}</span>

            <h1>
              {t("contact.hero.heading")}{" "}
              <span>{t("contact.hero.highlight")}</span>
            </h1>

            <p>{t("contact.hero.description")}</p>
          </section>

          {/* Main Contact Layout */}
          <section className="contact-main">
            {/* Contact Information */}
            <aside className="contact-details">
              <div className="contact-details-top">
                <span className="contact-small-label">
                  {t("contact.information.label")}
                </span>

                <h2>{t("contact.information.heading")}</h2>

                <p>{t("contact.information.description")}</p>
              </div>

              <div className="contact-detail-list">
                <div className="contact-detail-item">
                  <span className="contact-detail-icon">
                    <FaMapMarkerAlt />
                  </span>

                  <div>
                    <h4>{t("contact.details.locationTitle")}</h4>
                    <p>{t("contact.details.address")}</p>
                  </div>
                </div>

                <div className="contact-detail-item">
                  <span className="contact-detail-icon">
                    <FaPhoneAlt />
                  </span>

                  <div>
                    <h4>{t("contact.details.phoneTitle")}</h4>
                    <a href="tel:+919944437147">+91 99444 37147</a>
                    <a href="tel:+919944457147">+91 99444 57147</a>
                  </div>
                </div>

                <div className="contact-detail-item">
                  <span className="contact-detail-icon">
                    <FaEnvelope />
                  </span>

                  <div>
                    <h4>{t("contact.details.emailTitle")}</h4>
                    <a href="mailto:info@sbttex.com">info@sbttex.com</a>
                  </div>
                </div>

                <div className="contact-detail-item">
                  <span className="contact-detail-icon">
                    <FaClock />
                  </span>

                  <div>
                    <h4>{t("contact.details.hoursTitle")}</h4>
                    <p>{t("contact.details.days")}</p>
                    <p>{t("contact.details.hours")}</p>
                    <p>{t("contact.details.closed")}</p>
                  </div>
                </div>
              </div>

              <a
                href="https://wa.me/919944437147"
                target="_blank"
                rel="noreferrer"
                className="contact-whatsapp"
              >
                <FaWhatsapp />
                {t("contact.details.whatsapp")}
                <FaArrowRight className="contact-whatsapp-arrow" />
              </a>
            </aside>

            {/* Contact Form */}
            <div className="contact-form-panel">
              <div className="contact-form-heading">
                <span className="contact-small-label">
                  {t("contact.form.label")}
                </span>

                <h2>{t("contact.form.heading")}</h2>

                <p>{t("contact.form.description")}</p>
              </div>

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-form-row">
                  <div className="contact-field">
                    <label htmlFor="contact-name">
                      {t("contact.form.nameLabel")}
                    </label>

                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      placeholder={t("contact.form.namePlaceholder")}
                      value={formData.name}
                      onChange={handleChange}
                      autoComplete="name"
                      required
                    />
                  </div>

                  <div className="contact-field">
                    <label htmlFor="contact-email">
                      {t("contact.form.emailLabel")}
                    </label>

                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      placeholder={t("contact.form.emailPlaceholder")}
                      value={formData.email}
                      onChange={handleChange}
                      autoComplete="email"
                      required
                    />
                  </div>
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-subject">
                    {t("contact.form.subjectLabel")}
                  </label>

                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    placeholder={t("contact.form.subjectPlaceholder")}
                    value={formData.subject}
                    onChange={handleChange}
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-message">
                    {t("contact.form.messageLabel")}
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder={t("contact.form.messagePlaceholder")}
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="contact-submit">
                  {t("contact.form.submit")}
                  <FaArrowRight />
                </button>

                <p className="contact-form-note">{t("contact.form.note")}</p>
              </form>
            </div>
          </section>

          {/* Map */}
          <section className="contact-location">
            <div className="contact-location-heading">
              <div>
                <span className="contact-small-label">
                  {t("contact.map.label")}
                </span>

                <h2>{t("contact.map.heading")}</h2>
              </div>

              <p>{t("contact.map.description")}</p>
            </div>

            <div className="contact-map">
              <iframe
                title={t("contact.map.title")}
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.9411021380615!2d78.07210677390808!3d10.96781836961375!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baa2fac3d6c70dd%3A0x901d1d30b7f2c582!2sSBT%20TEX!5e0!3m2!1sen!2sin!4v1794896590401!5m2!1sen!2sin"
                loading="lazy"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default Contact;
