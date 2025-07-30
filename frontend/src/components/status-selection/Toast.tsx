import React from "react";

import ToastIcon from "./ToastIcon";

interface ToastProps {
    message: string;
    parentRelative?: boolean;
}
const Toast: React.FC<ToastProps> = ({ message, parentRelative }) => (
    <div
        className={
            parentRelative
                ? `absolute top-4 left-1/2 transform -translate-x-1/2 w-full max-w-xs bg-gradient-to-r from-green-500 to-emerald-600 text-white px-5 py-3 rounded-xl shadow-lg animate-fade-in-out flex items-center justify-center gap-2`
                : `fixed bottom-4 right-4 max-w-xs bg-gradient-to-r from-green-500 to-emerald-600 text-white px-5 py-3 rounded-xl shadow-lg animate-fade-in-out flex items-center gap-2`
        }
    >
        <ToastIcon />
        <span className="text-sm font-medium">{message}</span>
    </div>
);

export default Toast;
