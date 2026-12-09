import React from "react";
import { format } from "date-fns";

import type { Position } from "../utils/types";

const Experience = ({ experience }: { experience: Position }) => {
  return (
    <li className="mb-5 flex flex-row gap-2 text-sm">
      <div className="w-40">
        <span
          className="text-sm"
          aria-label={`${format(new Date(experience.startDate), "MMMM yyyy")} to ${format(new Date(experience.endDate), "MMMM yyyy")}`}
        >
          {format(new Date(experience.startDate), "yyyy MMM")}
          {" - "}
          {format(new Date(experience.endDate), "yyyy MMM")}
        </span>
      </div>
      <div>
        <h3>
          {experience.position} <span className="text-xs font-bold">@</span>{" "}
          {experience.company}
        </h3>
        {experience.description instanceof Array ? (
          experience.description.map((desc, idx) => (
            <p key={idx} className="pb-2 text-slate-400">
              {desc}
            </p>
          ))
        ) : (
          <p className="pb-2 text-slate-400">{experience.description}</p>
        )}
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
