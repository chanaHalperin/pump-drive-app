import type React from "react";

import refresh from "../assets/images/Refresh arrow.png";

type RefreshButtonProps = {
  onRefresh: () => void;
};

export const RefreshButton = ({ onRefresh }: RefreshButtonProps) => {
  return (
    <button onClick={onRefresh}>
      <img className="w-[5vw] m-20" src={refresh} />
    </button>
  );
};
