import React from "react"
import { useTranslation } from 'react-i18next';
import { RefreshButton } from "./RefreshButton";

type NoTransportsProps = {
    onRefresh: () => void;
};

export const NoTransports: React.FC<NoTransportsProps> = ({ onRefresh }) => {
    const { t } = useTranslation();

    return (
        <div className="bg-gray-100 p-10">
            <h1 className='text-center text-red-500 text-6xl font-bold mt-20 mb-20'>{t('No Transport')}</h1>
            <RefreshButton onRefresh={onRefresh} />
        </div>
    );
};