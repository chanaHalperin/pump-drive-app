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
            <h1 style={{color: 'red',margin: '15vh'}}>{t('No Transport')}</h1>
            <RefreshButton onRefresh={onRefresh} />
        </div>
    );
};

