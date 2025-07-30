import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import { Button } from "../ui/button";
import PrivacyListSection1 from "./PrivacyListSection1";
import PrivacyListSection2 from "./PrivacyListSection2";
import PrivacyTextSection from "./PrivacyTextSection";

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
                        [direction === "rtl" ? "right" : "left"]: "auto",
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

                <PrivacyListSection1 />
                <PrivacyListSection2 />
                <PrivacyTextSection section="section3" text="text3" />
                <PrivacyTextSection section="section4" text="text4" />
                <PrivacyTextSection section="section5" text="text5" />
                <PrivacyTextSection section="section6" text="text6" />
            </div>
        </div>
    );
};

export default PrivacyPolicy;
