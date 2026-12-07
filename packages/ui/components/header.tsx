import React from "react";

interface HeaderProps {
  title: string;
}

export const Header: React.FC<HeaderProps> = ({ title }) => {
  return (
    <header className="mb-10">
      <h1 className="text-3xl font-bold mb-3">{title}</h1>
      <span>Full Stack Developer</span>

      <p>I build accessible experiences for the web.</p>
    </header>
  );
};
