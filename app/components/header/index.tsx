import React from "react";
import { FaLinkedin } from "react-icons/fa";

type Props = {};

export const Header = (props: Props) => {
  return (
    <header className="flex w-full max-w-85 flex-col">
      <h1 className="mb-0 text-3xl font-bold">Bernardo Bessa Sze</h1>
      <span>Full Stack Software Developer</span>
      <p className="mt-5 max-w-65 text-justify">
        I build accessible, pixel-perfect, user-focused experiences for the web.
      </p>
      {/**
       * ADD nav
       */}
    </header>
  );
};
