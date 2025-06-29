import React from "react";
import { useTranslation } from 'react-i18next';
import { RefreshButton } from "./RefreshButton";

type NoTransportsProps = {
    onRefresh: () => void;
};

export const NoTransports: React.FC<NoTransportsProps> = ({ onRefresh }) => {
    const { t } = useTranslation();

    return (
        <div>
            <p>{t('No transport')}</p>
            <RefreshButton onRefresh={onRefresh} />
        </div>
    );
};

