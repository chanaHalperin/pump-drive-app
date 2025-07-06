import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { PrivacySection, PrivacyList, PrivacyText } from "./PrivacySubComponents";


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

        <PrivacySection title={t("PrivacyPolicy.section1") as string}>
          <PrivacyList
            items={[
              t("PrivacyPolicy.list1_1"),
              t("PrivacyPolicy.list1_2"),
              t("PrivacyPolicy.list1_3"),
              t("PrivacyPolicy.list1_4"),
            ]}
          />
        </PrivacySection>

        <PrivacySection title={t("PrivacyPolicy.section2") as string}>
          <PrivacyList
            items={[
              t("PrivacyPolicy.list2_1"),
              t("PrivacyPolicy.list2_2"),
              t("PrivacyPolicy.list2_3"),
              t("PrivacyPolicy.list2_4"),
            ]}
          />
        </PrivacySection>

        <PrivacySection title={t("PrivacyPolicy.section3") as string}>
          <PrivacyText>{t("PrivacyPolicy.text3")}</PrivacyText>
        </PrivacySection>

        <PrivacySection title={t("PrivacyPolicy.section4") as string}>
          <PrivacyText>{t("PrivacyPolicy.text4")}</PrivacyText>
        </PrivacySection>

        <PrivacySection title={t("PrivacyPolicy.section5") as string}>
          <PrivacyText>{t("PrivacyPolicy.text5")}</PrivacyText>
        </PrivacySection>

        <PrivacySection title={t("PrivacyPolicy.section6") as string}>
          <PrivacyText>{t("PrivacyPolicy.text6")}</PrivacyText>
        </PrivacySection>
      </div>
    </div>
  );
};

export default PrivacyPolicy;