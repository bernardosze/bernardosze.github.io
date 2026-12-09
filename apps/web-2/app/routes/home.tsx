import { About, Header, Experience } from "@repo/ui";

// CONSTANTS
const title = "Bernardo Bessa Sze";
const description = "Welcome to my portfolio.";
const about =
  "Full-stack developer with 8+ years building AI-driven conversational tools, real-time communication features, and accessible web applications for healthcare, SaaS, and e-commerce platforms. Specialized in ReactJS, TypeScript, and NodeJS, with a track record of shipping production features used by over 20 customers across 3 continents and turning complex product requirements into maintainable, scalable systems.";

export function meta() {
  return [{ title }, { name: "description", content: description }];
}

export default function Home() {
  return (
    <div className="lg:flex lg:justify-between lg:gap-4">
      <Header title={title} />
      <main className="pt-24 lg:w-[52%] lg:py-24">
        <About content={about} />
        <Experience />
      </main>
    </div>
  );
}
