import type { ButtonConfig } from "../types/interfaces/ButtonConfig";

const buttonConfigs: ButtonConfig[] = [
  {
    name: "Get Started",
    validStatuses: [0, 1],
    message: "Only if status is Order/Awaiting Execution",
    action: (navigate) => {
      alert("Get Started action");
    },
  },
  {
    name: "Change Status",
    validStatuses: [0, 1, 2, 3, 4, 5],
    message: "Not possible after completion",
    action: (navigate) => {
      navigate("/status-selection");
    },
  },
  {
    name: "Edit",
    validStatuses: [4, 5],
    message: 'Only in "Settled" or "Start Pumping" status',
    action: (navigate) => {
      alert("Edit action");
    },
  },
  {
    name: "Signature",
    validStatuses: [6],
    message:
      '"Finished" status required; after signing – "Order already signed" message is displayed',
    action: (navigate) => {
      alert("Signature action");
    },
  },
  {
    name: "Map",
    validStatuses: [2],
    message: 'Only when status is "Get Started"',
    action: (navigate) => {
      navigate("/map-tracking");
    },
  },
];
export default buttonConfigs;
