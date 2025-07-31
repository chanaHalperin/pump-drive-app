import React from "react";

import type {
    PrivacyListProps,
    PrivacySectionProps,
    PrivacyTextProps,
} from "../../types/interfaces/PrivacyPolicy";

export const PrivacySection: React.FC<PrivacySectionProps> = ({
    title,
    children,
}) => (
    <section className="mt-[2vw]">
        <h2 className="text-[#3b5998]">{title}</h2>
        {children}
    </section>
);

export const PrivacyList: React.FC<PrivacyListProps> = ({ items }) => (
    <ul className="leading-[2] mb-[2vw] ps-[2vw]">
        {items.map((item, idx) => (
            <li key={idx}>{item}</li>
        ))}
    </ul>
);

export const PrivacyText: React.FC<PrivacyTextProps> = ({ children }) => (
    <p className="leading-[1.8] mb-[2vw] text-[#444]">{children}</p>
);
