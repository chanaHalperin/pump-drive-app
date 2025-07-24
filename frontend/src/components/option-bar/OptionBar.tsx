import React from "react";
import { useTranslation } from "react-i18next";
<<<<<<< HEAD:src/components/OptionBar/OptionBar.tsx
import type { i18n as i18nType } from "i18next";
import { useDispatch } from "react-redux";
=======
import { useDispatch, useSelector } from "react-redux";
>>>>>>> origin/dev:frontend/src/components/option-bar/OptionBar.tsx

import { insertSelected } from "../../redux/slices/OptionBarSelected";
import type { RootState } from "../../redux/store/store";
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs";

interface OptionBarProps {
  selectedFilter: string;
  setSelectedFilter: (filter: string) => void;
}

const OptionBar: React.FC<OptionBarProps> = ({ selectedFilter, setSelectedFilter }) => {
  const { t, i18n } = useTranslation();
  const currentLanguage = (i18n as any).language;
  const dispatch = useDispatch();
<<<<<<< HEAD:src/components/OptionBar/OptionBar.tsx

  const handleButtonClick = (option: string) => {
    setSelectedFilter(option); 
=======
  const selected = useSelector((state: RootState) => state.options.status);

  const handleButtonClick = (option: string) => {
>>>>>>> origin/dev:frontend/src/components/option-bar/OptionBar.tsx
    dispatch(insertSelected(option));
  };

  const options = [
    { key: "today", label: t("OptionBar.Today") },
<<<<<<< HEAD:src/components/OptionBar/OptionBar.tsx
    { key: "tomorrow", label: t("OptionBar.Tomorrow") },
=======
    { key: "all", label: t("OptionBar.All") },
>>>>>>> origin/dev:frontend/src/components/option-bar/OptionBar.tsx
    { key: "opens", label: t("OptionBar.Open") },
    { key: "archive", label: t("OptionBar.Archived") },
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
              selectedFilter === option.key ? "bg-green-500 text-white" : ""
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
