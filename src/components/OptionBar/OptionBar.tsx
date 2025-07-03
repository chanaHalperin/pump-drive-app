import React from "react";
import { useTranslation } from 'react-i18next';
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs"

import './OptionBar.css';
import { insertSelected } from "../../redux/slices/OptionBarSelected";
import { useDispatch } from "react-redux";

const OptionBar: React.FC = () => {
    const { t } = useTranslation();
    const dispatch = useDispatch()

    const handleButtonClick = (option: string) => {
        dispatch(insertSelected(option))
    };

    const options = [
        { key: 'today', label: t('OptionBar.Today') },
        { key: 'opens', label: t('OptionBar.Open') },
        { key: 'archive', label: t('OptionBar.Archived') },
    ];
    return (
        <Tabs defaultValue="today" className="w-[400px]">
            <TabsList>
                {options.map(option => (
                    <TabsTrigger
                        key={option.key}
                        value={option.key}
                        onClick={() => handleButtonClick(option.key)}
                    >
                        {option.label}
                    </TabsTrigger>
                ))}
            </TabsList>
        </Tabs>
    );
};

export default OptionBar;
