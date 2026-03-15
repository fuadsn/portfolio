import { Link } from "react-router-dom";

const getMonthsSince = (startYear: number, startMonth: number): string => {
  const now = new Date();
  const months =
    (now.getFullYear() - startYear) * 12 + (now.getMonth() + 1 - startMonth);
  if (months < 1) return "< 1 month";
  if (months === 1) return "1 month";
  return `${months} months`;
};

const Work = () => {
  return (
    <main className="min-h-screen bg-background text-foreground max-w-2xl mx-auto px-6 py-16 opacity-80">
      <Link to="/" className="text-md underline">
        &larr; Back
      </Link>

      <h1 className="text-4xl mt-8">Work</h1>

      <div className="mt-8">
        <p className="text-lg">Product Engineer</p>
        <p className="text-md opacity-60">
          Hoomans | {getMonthsSince(2025, 6)}
        </p>
        <ul className="mt-2 text-md list-disc list-inside space-y-1">
          <li>
            Maintaining apps such as{" "}
            <a
              href="https://kissa.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Kissa
            </a>
          </li>
          <li>
            Building web apps such as{" "}
            <a
              href="https://parvara.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Parvara
            </a>
            ,{" "}
            <a
              href="https://aiimpactcommons.global/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              AI Impact Commons
            </a>
          </li>
        </ul>
      </div>

      <h2 className="text-2xl mt-12">Education</h2>

      <div className="mt-4">
        <p className="text-lg">BSc in Data Science</p>
        <p className="text-md opacity-60">IIT Madras | First Year</p>
      </div>

      <h2 className="text-2xl mt-12">Skills</h2>

      <div className="mt-4 space-y-2 text-md">
        <p>
          <span className="opacity-60">Languages:</span> Python, TypeScript,
          JavaScript, Dart
        </p>
        <p>
          <span className="opacity-60">Frameworks:</span> React, Next.js, React
          Router, Flutter
        </p>
        <p>
          <span className="opacity-60">Specializations:</span> Full-stack web
          development, cross-platform mobile development, API design, UI/UX
          implementation
        </p>
      </div>
    </main>
  );
};

export default Work;
