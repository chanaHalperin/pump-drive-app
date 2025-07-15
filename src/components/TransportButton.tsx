import React from "react";

import { Button } from "./ui/button";

const TransportButton: React.FC<{
  name: string;
  onClick: () => void;
  className: string;
}> = ({ name, onClick, className }) => (
  <Button onClick={onClick} className={className}>
    {name}
  </Button>
);

export default TransportButton;
