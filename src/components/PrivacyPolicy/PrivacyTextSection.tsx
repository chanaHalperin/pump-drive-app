import { PrivacySection, PrivacyText } from "./PrivacySubComponents";
import { useTranslation } from "react-i18next";

const PrivacyTextSection = ({ section, text }: { section: string; text: string }) => {
  const { t } = useTranslation();
  return (
    <PrivacySection title={t(`PrivacyPolicy.${section}`) as string}>
      <PrivacyText>{t(`PrivacyPolicy.${text}`)}</PrivacyText>
    </PrivacySection>
  );
};

export default PrivacyTextSection;
