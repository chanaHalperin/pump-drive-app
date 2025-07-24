import React from "react";

import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";

import { insertSelected } from "../../redux/slices/OptionBarSelected";
import type { RootState } from "../../redux/store/store";
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs";

const OptionBar: React.FC = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const selected = useSelector((state: RootState) => state.options.status);

  const handleButtonClick = (option: string) => {
    dispatch(insertSelected(option));
  };

  const options = [
    { key: "today", label: t("OptionBar.Today") },
    { key: "all", label: t("OptionBar.All") },
    { key: "opens", label: t("OptionBar.Open") },
    { key: "archive", label: t("OptionBar.Archived") },
  ];
  return (
    <Tabs
      defaultValue={selected==='archive'? "archive" : "today"}
      className={`w-[100vw] h-[10vh] flex items-center justify-center ${i18n.language === "he" ? "flex-row-reverse" : "flex-row"}`}
    >
      <TabsList className="flex gap-4">
        {options.map((option) => (
          <TabsTrigger
            key={option.key}
            className={`w-[20vw] h-[8vh] text-center text-lg font-semibold ${selected === option.key ? "bg-green-500 text-white" : ""}`}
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
