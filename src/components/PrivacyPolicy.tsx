import { useTranslation } from "react-i18next";

const PrivacyPolicy = () => {
  const { t, i18n } = useTranslation();
  const direction = i18n.language === "he" ? "rtl" : "ltr";

  return (
    <div
      style={{
        padding: "2rem",
        maxWidth: 800,
        margin: "0 auto",
        direction: direction,
      }}
    >
      <h1 style={{ color: "#3b5998" }}>{t("PrivacyPolicy.title")}</h1>
      <p>{t("PrivacyPolicy.intro")}</p>

      <h2 style={{ color: "#3b5998" }}>{t("PrivacyPolicy.section1")}</h2>
      <ul>
        <li>{t("PrivacyPolicy.list1_1")}</li>
        <li>{t("PrivacyPolicy.list1_2")}</li>
        <li>{t("PrivacyPolicy.list1_3")}</li>
        <li>{t("PrivacyPolicy.list1_4")}</li>
      </ul>

      <h2 style={{ color: "#3b5998" }}>{t("PrivacyPolicy.section2")}</h2>
      <ul>
        <li>{t("PrivacyPolicy.list2_1")}</li>
        <li>{t("PrivacyPolicy.list2_2")}</li>
        <li>{t("PrivacyPolicy.list2_3")}</li>
        <li>{t("PrivacyPolicy.list2_4")}</li>
      </ul>

      <h2 style={{ color: "#3b5998" }}>{t("PrivacyPolicy.section3")}</h2>
      <p>{t("PrivacyPolicy.text3")}</p>

      <h2 style={{ color: "#3b5998" }}>{t("PrivacyPolicy.section4")}</h2>
      <p>{t("PrivacyPolicy.text4")}</p>

      <h2 style={{ color: "#3b5998" }}>{t("PrivacyPolicy.section5")}</h2>
      <p>{t("PrivacyPolicy.text5")}</p>

      <h2 style={{ color: "#3b5998" }}>{t("PrivacyPolicy.section6")}</h2>
      <p>{t("PrivacyPolicy.text6")}</p>
    </div>
  );
};

export default PrivacyPolicy;