import { useTranslation } from "react-i18next";
import "../../../assets/css/page/translate.css";

const langs = [
  { code: "en", label: "English 🇬🇧" },
  { code: "hi", label: "Hindi 🇮🇳" },
  { code: "ta", label: "Tamil 🇮🇳" },
];

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const currentLang = langs.some((lang) => lang.code === i18n.resolvedLanguage)
    ? i18n.resolvedLanguage
    : "en";

  const changeLang = async (e) => {
    const selectedLang = e.target.value;

    await i18n.changeLanguage(selectedLang); 

    localStorage.setItem("selectedLanguage", selectedLang);
  };

  return (
    <div className="lang-switcher">
      <select
        value={currentLang}
        onChange={changeLang}
        aria-label="Select website language"
      >
        {langs.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {lang.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default LanguageSwitcher;
