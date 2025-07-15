import { useNavigate } from "react-router-dom";

export interface ButtonConfig {
  name: string;
  validStatuses: number[];
  message: string;
  action?: (navigate: ReturnType<typeof useNavigate>) => void;
}
