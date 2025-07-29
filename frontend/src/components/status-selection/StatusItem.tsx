import React from "react";

import { useTranslation } from "react-i18next";

interface StatusItemProps {
    code: number;
    currentStatus: number;
    onClick: () => void;
}

const StatusItem: React.FC<StatusItemProps> = ({
    code,
    currentStatus,
    onClick,
}) => {
    const { t } = useTranslation();
    const cs = currentStatus;
    let classes =
        "px-4 py-2 rounded-lg border transition-all font-semibold flex justify-between items-center";

    if (code === cs) classes += " bg-green-700 text-white border-green-700";
    else if (code === cs + 1)
        classes +=
            " bg-green-200 hover:bg-green-300 cursor-pointer border-green-300";
    else if (code < cs)
        classes +=
            " bg-green-100 opacity-60 cursor-not-allowed border-green-200";
    else
        classes +=
            " bg-green-50 text-gray-500 cursor-not-allowed border-green-100";

    return (
        <li className={classes} onClick={onClick}>
            {t(`StatusSelection.statuses.${code}`)}
        </li>
    );
};

export default StatusItem;
