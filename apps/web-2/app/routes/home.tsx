import {
  About,
  Header,
  Education,
  ExperienceList,
  type Position,
} from "@repo/ui";

// CONSTANTS
const title: string = "Bernardo Bessa Sze";
const description: string = "Welcome to my portfolio.";
const about: string =
  "Full-stack developer with 8+ years building AI-driven conversational tools, real-time communication features, and accessible web applications for healthcare, SaaS, and e-commerce platforms. Specialized in ReactJS, TypeScript, and NodeJS, with a track record of shipping production features used by over 20 customers across 3 continents and turning complex product requirements into maintainable, scalable systems.";
const experience: Position[] = [
  {
    startDate: "2023-03-06",
    endDate: "2026-08-10",
    company: "Salesfloor (now part of Tulip)",
    position: "Senior Full-Stack Developer",
    description: [
      "Architected fully accessible UI component libraries adopted across 4 products, ensuring WCAG-compliant interactions across devices and assistive technologies.",
      "Built AI-driven conversational software handling 6 complex user flows, enabling context-aware customer interactions at scale.",
      "Engineered real-time video chat integration connecting customers with sales reps, powering hundreds of live sessions per month.",
      "Delivered interactive dashboards used by 35% of sales reps daily to track and report customer engagement, cutting time to surface trends by 40%.",
    ],
    technologies: [
      "ReactJS",
      "TypeScript",
      "Python",
      "FastAPI",
      "MySQL",
      "NextJS",
      "React Native",
    ],
  },
  {
    startDate: "2020-06-08",
    endDate: "2022-11-22",
    company: "Iotum",
    position: "Software Developer",
    description: [
      "Delivered full-stack features across ReactJS and Ruby on Rails, owning functionality end-to-end from database to UI.",
      "Adapted core application functionality for 8 white-label partners while preserving a single reusable codebase.",
      "Wrote and maintained automated test coverage using Jest and RSpec, improving release confidence and increasing code coverage by 15%.",
      "Partnered with product, design, and engineering stakeholders to troubleshoot issues and refine requirements, shortening delivery cycles by 2.",
    ],
    technologies: [
      "Ruby on Rails",
      "ReactJS",
      "TypeScript",
      "MySQL",
      "NodeJS",
      "Cordova",
    ],
  },
  {
    startDate: "2019-10-06",
    endDate: "2020-05-20",
    company: "Cadence Health Centre",
    position: "Software Developer",
    description: [
      "Built a telemedicine platform supporting hundreds of remote patient visits, extending existing clinical information systems.",
      "Optimized SQL queries and reporting tools, cutting report generation time by 80% and improving access to operational data.",
      "Integrated OSCAR EMR with external systems, connecting clinical data across 4  platforms.",
      "Maintained and supported the OSCAR EMR environment, resolving local application issues and driving system improvements.",
    ],
    technologies: ["NodeJS", "MySQL", "OSCAR EMR"],
  },
  {
    startDate: "2016-07-06",
    endDate: "2027-08-20",
    company: "uCoffee",
    position: "Front-End Developer",
    description: [
      "Redesigned key UI flows to improve product discovery, increasing engagement by 35%.",
      "Built and maintained backend functionality in PHP and CodeIgniter, supporting core e-commerce operations.",
      "Integrated the platform with third-party marketing tools, streamlining campaign tracking and customer acquisition.",
      "Built responsive landing pages for marketing campaigns, contributing to new customer sign-ups.",
    ],
    technologies: ["PHP", "WordPress", "JavaScript", "MySQL"],
  },
];

export function meta() {
  return [{ title }, { name: "description", content: description }];
}

export default function Home() {
  return (
    <div className="lg:flex lg:justify-between lg:gap-4">
      <Header title={title} />
      <main className="pt-24 lg:w-[52%] lg:py-24">
        <About content={about} />
        <ExperienceList experiences={experience} />
        <Education />
      </main>
    </div>
  );
}
