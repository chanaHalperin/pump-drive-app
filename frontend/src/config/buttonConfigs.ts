import type { ButtonConfig } from "../types/interfaces/ButtonConfig";

const buttonConfigs: ButtonConfig[] = [
    {
        name: "TransportButtons.Get_Started",
        validStatuses: [0, 1],
        message: "TransportButtons.Get_Started_mes",
        action: () => {
            alert("Get Started action");
        },
    },
    {
        name: "TransportButtons.Change_Status",
        validStatuses: [0, 1, 2, 3, 4, 5],
        message: "TransportButtons.Change_Status_mes",
        action: (navigate) => {
            navigate("/status-selection");
        },
    },
    {
        name: "TransportButtons.Edit",
        validStatuses: [4, 5],
        message: "TransportButtons.Edit_mes",
        action: () => {
            alert("Edit action");
        },
    },
    {
        name: "TransportButtons.Signature",
        validStatuses: [6],
        message: "TransportButtons.Signature_mes",
        action: () => {
            alert("Signature action");
        },
    },
    {
        name: "TransportButtons.Map",
        validStatuses: [2],
        message: "TransportButtons.Map_mes",
        action: (navigate) => {
            navigate("/map-tracking");
        },
    },
];
export default buttonConfigs;
