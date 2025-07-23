import type React from "react";
import refresh from "../assets/images/Refresh arrow.png";
import { Button } from "./ui/button";
import { RefreshCcw as RefreshIcon } from "lucide-react";
import { t } from "i18next";

type RefreshButtonProps = {
  onRefresh: () => void;
};

export const RefreshButton = ({ onRefresh }: RefreshButtonProps) => {
  return (

    <Button
      onClick={onRefresh} variant="outline" className="gap-2" title={t("Refresh.refreshButton")}>
      <RefreshIcon className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 text-gray-600 animate-spin"/>
    </Button>

    // <button onClick={onRefresh}>
    //   <img className="w-[5vw] m-20" src={refresh} />
    // </button>
  );
};