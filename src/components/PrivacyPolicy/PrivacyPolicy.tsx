import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import "./PrivacyPolicy.css";

const PrivacyPolicy = () => {
  const { t, i18n } = useTranslation();
  const direction = i18n.language === "he" ? "rtl" : "ltr";
  const navigate = useNavigate();

  return (
    <div
      className="privacy-policy-root"
      style={{ direction }}
    >
      <div className="privacy-policy-container">
        <button
          onClick={() => navigate("/")}
          className="privacy-policy-back-btn"
          style={{
            [direction === "rtl" ? "left" : "right"]: "2vw",
            [direction === "rtl" ? "right" : "left"]: "auto"
          }}
        >
          {t("PrivacyPolicy.BackToHome")}
        </button>
        <br />
        <br />
        <h1 className="privacy-policy-title">
          {t("PrivacyPolicy.title")}
        </h1>
        <p className="privacy-policy-intro">
          {t("PrivacyPolicy.intro")}
        </p>

        <h2 className="privacy-policy-section">
          {t("PrivacyPolicy.section1")}
        </h2>
        <ul className="privacy-policy-list">
          <li>{t("PrivacyPolicy.list1_1")}</li>
          <li>{t("PrivacyPolicy.list1_2")}</li>
          <li>{t("PrivacyPolicy.list1_3")}</li>
          <li>{t("PrivacyPolicy.list1_4")}</li>
        </ul>

        <h2 className="privacy-policy-section">
          {t("PrivacyPolicy.section2")}
        </h2>
        <ul className="privacy-policy-list">
          <li>{t("PrivacyPolicy.list2_1")}</li>
          <li>{t("PrivacyPolicy.list2_2")}</li>
          <li>{t("PrivacyPolicy.list2_3")}</li>
          <li>{t("PrivacyPolicy.list2_4")}</li>
        </ul>

        <h2 className="privacy-policy-section">
          {t("PrivacyPolicy.section3")}
        </h2>
        <p className="privacy-policy-text">
          {t("PrivacyPolicy.text3")}
        </p>

        <h2 className="privacy-policy-section">
          {t("PrivacyPolicy.section4")}
        </h2>
        <p className="privacy-policy-text">
          {t("PrivacyPolicy.text4")}
        </p>

        <h2 className="privacy-policy-section">
          {t("PrivacyPolicy.section5")}
        </h2>
        <p className="privacy-policy-text">
          {t("PrivacyPolicy.text5")}
        </p>

        <h2 className="privacy-policy-section">
          {t("PrivacyPolicy.section6")}
        </h2>
        <p className="privacy-policy-text">
          {t("PrivacyPolicy.text6")}
        </p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;