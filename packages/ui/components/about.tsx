import React from "react";

type Props = {
  content: string;
};

export const About = (props: Props) => {
  return (
    <section className="mb-15" aria-label="About Me">
      <h2>About Me</h2>
      <p className="text-slate-400">{props.content}</p>
    </section>
  );
};
