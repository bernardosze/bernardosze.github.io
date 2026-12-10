import React from "react";

type Props = {
  content: string | string[];
};

export const About = (props: Props) => {
  return (
    <section className="mb-15" aria-label="About Me">
      <h2>About Me</h2>
      {props.content instanceof Array ? (
        props.content.map((paragraph, idx) => (
          <p key={idx} className="pb-3 text-slate-400">
            {paragraph}
          </p>
        ))
      ) : (
        <p className="text-slate-400">{props.content}</p>
      )}
    </section>
  );
};
