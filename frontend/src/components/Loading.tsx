import React from "react";

import "../index.css";

const Loading: React.FC = () => {
    return (
        <div className="flex items-center justify-center h-screen">
            <div className="border-t-2 border-t-neutral-950 rounded-full w-9 h-9 animate-spin"></div>
        </div>
    );
};

export default Loading;
