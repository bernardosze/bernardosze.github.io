import React from "react";

type Props = {
  content: string;
};

export const About = (props: Props) => {
  return (
    <section className="mt-5">
      <h2 className="text-2xl font-bold">About Me</h2>
      <p>{props.content}</p>
    </section>
  );
};
