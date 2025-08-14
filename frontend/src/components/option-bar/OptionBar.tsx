import React from "react";

import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";

import { insertSelected } from "../../redux/slices/OptionBarSelected";
import type { OptionBarProps } from "../../types/interfaces/OptionBar";
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs";

const OptionBar: React.FC<OptionBarProps> = ({
    selectedFilter,
    setSelectedFilter,
}) => {
    const { t, i18n } = useTranslation();
    const currentLanguage = i18n.language;
    const dispatch = useDispatch();

    const handleButtonClick = (option: string) => {
        setSelectedFilter(option);
        dispatch(insertSelected(option));
    };

    const options = [
        { key: "archive", label: t("OptionBar.Archived") },
        { key: "open", label: t("OptionBar.Open") },
        { key: "tomorrow", label: t("OptionBar.Tomorrow") },
        { key: "today", label: t("OptionBar.Today") },
    ];

    return (
        <Tabs
            defaultValue={selectedFilter}
            className={`w-[100vw] h-[10vh] flex items-center justify-center ${
                currentLanguage === "he" ? "flex-row-reverse" : "flex-row"
            }`}
        >
            <TabsList className="flex gap-4">
                {options.map((option) => (
                    <TabsTrigger
                        key={option.key}
                        value={option.key}
                        onClick={() => handleButtonClick(option.key)}
                        className={`w-[20vw] h-[8vh] text-center text-lg font-semibold ${
                            selectedFilter === option.key
                                ? "bg-green-500 text-white"
                                : ""
                        }`}
                    >
                        {option.label}
                    </TabsTrigger>
                ))}
            </TabsList>
        </Tabs>
    );
};

export default OptionBar;
