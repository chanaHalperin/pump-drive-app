import { useTranslation } from "react-i18next";

import { PrivacyList, PrivacySection } from "./PrivacySubComponents";

const PrivacyListSection1 = () => {
    const { t } = useTranslation();
    return (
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
    );
};

export default PrivacyListSection1;
