import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Button } from "../ui/button";

const PrivacyPolicy = () => {
  const { t, i18n } = useTranslation();
  const direction = i18n.language === "he" ? "rtl" : "ltr";
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen bg-[#f5f7fa] flex items-center justify-center"
      style={{ direction }}
    >
      <div className="bg-white rounded-[2vw] shadow-[0_0.5vw_3vw_0_rgba(0,0,0,0.08)] p-[5vw_7vw_3vw_7vw] w-full font-segoe-ui relative box-border">
        <Button
          onClick={() => navigate("/")}
          className="absolute top-[3vw] ltr:right-[3vw] rtl:left-[3vw] bg-[#3b5998] text-white border-none rounded-[1vw] py-[1vw] px-[3vw] cursor-pointer font-semibold min-w-[12vw] hover:bg-[#2b3a55]"
          style={{
            [direction === "rtl" ? "left" : "right"]: "3vw",
            [direction === "rtl" ? "right" : "left"]: "auto"
          }}
        >
          {t("PrivacyPolicy.BackToHome")}
        </Button>
        <br />
        <br />
        <h1 className="text-[#2b3a55] border-b-[0.2vw] border-[#e0e7ef] pb-[1vw] text-center mt-0 mb-[3vw] font-bold tracking-[0.02em]">
          {t("PrivacyPolicy.title")}
        </h1>
        <p className="text-[#444] text-center mb-[3vw]">
          {t("PrivacyPolicy.intro")}
        </p>

        <h2 className="text-[#3b5998] mt-[2vw]">
          {t("PrivacyPolicy.section1")}
        </h2>
        <ul className="leading-[2] mb-[2vw] ps-[2vw]">
          <li>{t("PrivacyPolicy.list1_1")}</li>
          <li>{t("PrivacyPolicy.list1_2")}</li>
          <li>{t("PrivacyPolicy.list1_3")}</li>
          <li>{t("PrivacyPolicy.list1_4")}</li>
        </ul>

        <h2 className="text-[#3b5998] mt-[2vw]">
          {t("PrivacyPolicy.section2")}
        </h2>
        <ul className="leading-[2] mb-[2vw] ps-[2vw]">
          <li>{t("PrivacyPolicy.list2_1")}</li>
          <li>{t("PrivacyPolicy.list2_2")}</li>
          <li>{t("PrivacyPolicy.list2_3")}</li>
          <li>{t("PrivacyPolicy.list2_4")}</li>
        </ul>

        <h2 className="text-[#3b5998] mt-[2vw]">
          {t("PrivacyPolicy.section3")}
        </h2>
        <p className="leading-[1.8] mb-[2vw] text-[#444]">
          {t("PrivacyPolicy.text3")}
        </p>

        <h2 className="text-[#3b5998] mt-[2vw]">
          {t("PrivacyPolicy.section4")}
        </h2>
        <p className="leading-[1.8] mb-[2vw] text-[#444]">
          {t("PrivacyPolicy.text4")}
        </p>

        <h2 className="text-[#3b5998] mt-[2vw]">
          {t("PrivacyPolicy.section5")}
        </h2>
        <p className="leading-[1.8] mb-[2vw] text-[#444]">
          {t("PrivacyPolicy.text5")}
        </p>

        <h2 className="text-[#3b5998] mt-[2vw]">
          {t("PrivacyPolicy.section6")}
        </h2>
        <p className="leading-[1.8] mb-[2vw] text-[#444]">
          {t("PrivacyPolicy.text6")}
        </p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;