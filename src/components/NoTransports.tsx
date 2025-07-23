import React from "react";

import { useTranslation } from "react-i18next";

import { RefreshButton } from "./RefreshButton";

type NoTransportsProps = {
  onRefresh: () => void;
};

export const NoTransports: React.FC<NoTransportsProps> = ({ onRefresh }) => {
  const { t } = useTranslation();

  return (
    <div className="bg-gray-100 p-10  min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="text-center space-y-6">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-red-500">
          {t("NoTransport.title")}
        </h1>

        <p className="text-gray-600 text-md sm:text-lg">
          {t("NoTransport.explanation")}
        </p>
        <RefreshButton onRefresh={onRefresh} />

      </div>
    </div>

    // <div className="bg-gray-100 p-10">
    //   <h1 className="text-center text-red-500 text-6xl font-bold mt-20 mb-20">
    //     {t("No Transport")}
    //   </h1>
    //   <RefreshButton onRefresh={onRefresh} />
    // </div>
  );
};
