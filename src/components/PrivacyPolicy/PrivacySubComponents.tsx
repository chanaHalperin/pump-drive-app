import React from "react";

interface PrivacySectionProps {
  title: string;
  children: React.ReactNode;
}

export const PrivacySection: React.FC<PrivacySectionProps> = ({ title, children }) => (
  <section className="mt-[2vw]">
    <h2 className="text-[#3b5998]">{title}</h2>
    {children}
  </section>
);

interface PrivacyListProps {
  items: string[];
}

export const PrivacyList: React.FC<PrivacyListProps> = ({ items }) => (
  <ul className="leading-[2] mb-[2vw] ps-[2vw]">
    {items.map((item, idx) => (
      <li key={idx}>{item}</li>
    ))}
  </ul>
);

interface PrivacyTextProps {
  children: React.ReactNode;
}

export const PrivacyText: React.FC<PrivacyTextProps> = ({ children }) => (
  <p className="leading-[1.8] mb-[2vw] text-[#444]">{children}</p>
);
