import { useTranslation } from "react-i18next";

import { PrivacyList, PrivacySection } from "./PrivacySubComponents";

const PrivacyListSection2 = () => {
    const { t } = useTranslation();
    return (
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
    );
};

export default PrivacyListSection2;
