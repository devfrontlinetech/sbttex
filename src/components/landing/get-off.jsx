import { useState } from "react";
import { useTranslation } from "react-i18next";
import { FaArrowRight, FaEnvelope } from "react-icons/fa";
import "../../assets/css/landing/offer.css";

const Getoff = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      alert(t("getoff.validation"));
      return;
    }

    console.log("New customer email:", email);
    alert(t("getoff.success"));
    setEmail("");
  };

  return (
    <section className="get-off-section">
      <div className="get-off-container">
        <div className="get-off-content">
          <span className="get-off-eyebrow">{t("getoff.eyebrow")}</span>

          <h2>
            {t("getoff.headingStart")}
            <br />
            <span>{t("getoff.headingHighlight")}</span>
          </h2>

          <p className="get-off-description">{t("getoff.description")}</p>

          <form className="get-off-form" onSubmit={handleSubmit}>
            <div className="get-off-input-wrap">
              <FaEnvelope className="get-off-mail-icon" />

              <input
                type="email"
                placeholder={t("getoff.emailPlaceholder")}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <button type="submit">
              {t("getoff.claimOffer")}
              <FaArrowRight />
            </button>
          </form>

          <span className="get-off-note">{t("getoff.note")}</span>
        </div>

        <div className="get-off-visual">
          <div className="get-off-orbit"></div>

          <div className="get-off-discount">
            <span className="get-off-small-text">{t("getoff.enjoyUpTo")}</span>

            <div className="get-off-number">
              40<span>%</span>
            </div>

            <span className="get-off-off-text">{t("getoff.off")}</span>
          </div>

          <div className="get-off-stamp">{t("getoff.firstOrder")}</div>

          <span className="get-off-side-text">{t("getoff.sideText")}</span>
        </div>
      </div>
    </section>
  );
};

export default Getoff;
