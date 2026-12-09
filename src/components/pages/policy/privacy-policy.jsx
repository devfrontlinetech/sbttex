import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";

import "../../../assets/css/page/privacy-policy.css";
import Header from "../../layouts/header/header";
import Footer from "../../layouts/footer/footer";

const PrivacyPolicy = () => {
  const { t } = useTranslation();

  useEffect(() => {
    const sections = document.querySelectorAll(".privacy-section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-section");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const informationItems = t("privacyPolicy.information.items", {
    returnObjects: true,
  });

  const usageItems = t("privacyPolicy.usage.items", {
    returnObjects: true,
  });

  const sharingItems = t("privacyPolicy.sharing.items", {
    returnObjects: true,
  });

  return (
    <>
      <Header />

      <main className="privacy-policy-page">
        <h1 className="page-title">{t("privacyPolicy.title")}</h1>

        <section className="privacy-section">
          <p>
            {t("privacyPolicy.introduction.before")} <strong>SBT TEX</strong>
            {t("privacyPolicy.introduction.after")}
          </p>
        </section>

        <section className="privacy-section">
          <h2>{t("privacyPolicy.information.heading")}</h2>
          <ul>
            {informationItems.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="privacy-section">
          <h2>{t("privacyPolicy.usage.heading")}</h2>
          <ul>
            {usageItems.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="privacy-section">
          <h2>{t("privacyPolicy.sharing.heading")}</h2>
          <ul>
            {sharingItems.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="privacy-section">
          <h2>{t("privacyPolicy.security.heading")}</h2>
          <p>{t("privacyPolicy.security.description")}</p>
        </section>

        <section className="privacy-section">
          <h2>{t("privacyPolicy.cookies.heading")}</h2>
          <p>{t("privacyPolicy.cookies.description")}</p>
        </section>

        <section className="privacy-section">
          <h2>{t("privacyPolicy.rights.heading")}</h2>
          <p>{t("privacyPolicy.rights.description")}</p>
        </section>

        <section className="privacy-section">
          <h2>{t("privacyPolicy.changes.heading")}</h2>
          <p>{t("privacyPolicy.changes.description")}</p>
        </section>

        <section className="privacy-section">
          <h2>{t("privacyPolicy.contact.heading")}</h2>
          <p>{t("privacyPolicy.contact.description")}</p>

          <p>
            <strong>{t("privacyPolicy.contact.emailLabel")}: </strong>
            info@sbttex.com
            <br />
            <strong>{t("privacyPolicy.contact.phoneLabel")}: </strong>
            +91 98422 12345
            <br />
            <strong>{t("privacyPolicy.contact.addressLabel")}: </strong>
            SBT Tex, Kamarajapuram North, ThiruNagar 3rd Cross, Sengunthapuram
            PO, Karur, Tamil Nadu, India
          </p>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default PrivacyPolicy;
