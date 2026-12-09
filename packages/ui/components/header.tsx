import React from "react";

interface HeaderProps {
  title: string;
}

export const Header: React.FC<HeaderProps> = ({ title }) => {
  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[48%] lg:flex-col lg:justify-between lg:py-24">
      <section>
        <h1 className="mb-3 text-3xl font-bold">{title}</h1>
        <span className="text-sm">Full Stack Developer</span>

        <p className="mt-3">I build accessible experiences for the web.</p>
      </section>
    </header>
  );
};
