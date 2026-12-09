import React from "react";
import { format } from "date-fns";

import type { Position } from "../utils/types";

const Experience = ({ experience }: { experience: Position }) => {
  return (
    <li className="mb-5 text-sm">
      <div className="grid sm:grid-cols-10 sm:gap-8 md:gap-4">
        <div className="sm:col-span-3">
          <p
            className="mb-5 text-sm"
            aria-label={`${format(new Date(experience.startDate), "MMMM yyyy")} to ${format(new Date(experience.endDate), "MMMM yyyy")}`}
          >
            {format(new Date(experience.startDate), "yyyy MMM")}
            {" - "}
            {format(new Date(experience.endDate), "yyyy MMM")}
          </p>
          <div className="flex flex-wrap justify-end">
            {experience.technologies.map((tech, idx) => (
              <span
                key={idx}
                className="mr-2 mb-2 rounded bg-slate-950 px-2 py-1 text-xs text-slate-400"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
        <div className="sm:col-span-7">
          <h3 className="mb-5">
            {experience.position} <span className="text-xs font-bold">@</span>{" "}
            {experience.company}
          </h3>
          {experience.description instanceof Array ? (
            experience.description.map((desc, idx) => (
              <p key={idx} className="pb-3 text-slate-400">
                {desc}
              </p>
            ))
          ) : (
            <p className="pb-2 text-slate-400">{experience.description}</p>
          )}
        </div>
      </div>
    </li>
  );
};

export const ExperienceList = ({
  experiences,
}: {
  experiences: Position[];
}) => {
  return (
    <section className="mb-15" aria-label="Work Experience">
      <h2>Experience</h2>
      <ul>
        {experiences.map((experience, index) => (
          <Experience key={index} experience={experience} />
        ))}
      </ul>
    </section>
  );
};
