import Image from "next/image";
import Link from "next/link";

const skills = {
  Languages: ["C#", "Python", "JavaScript", "TypeScript", "Java", "C/C++", "Shell Script", "HTML/CSS"],
  "Frameworks & Libraries": ["React", "Next.js", "Tailwind CSS", "ASP.NET Core", "FastAPI", "Flask"],
  "Tools & Platforms": ["Git", "REST APIs", "WebSockets", "EventSub", "OAuth 2.0", "Agile/Scrum", "Linux"],
  "Databases & Deployment": ["SQLite", "MySQL", "Vercel", "Railway"],
};

const projects = [
  {
    title: "Twitch Channel Points Tracker",
    role: "Founder · Fwitz.com",
    period: "Jan 2026 – Present",
    description:
      "Track Channel Points across multiple live streams. A FastAPI service receives Twitch EventSub events over WebSockets and updates each streamer’s leaderboard and redemption history in real time.",
    tags: ["React", "TypeScript", "FastAPI", "Python", "MySQL", "WebSocket", "OAuth 2.0"],
    code: "https://github.com/cobosdaniel/Streamer-Social",
    live: "https://fwitz.com",
  },
  {
    title: "Food Tracker",
    period: "Dec 2026",
    description:
      "Scan a barcode with a phone camera or upload a photo to log a meal. The browser decodes the barcode locally, then the API looks up nutrition data through Open Food Facts. Interactive charts compare daily intake with the goals in effect that day.",
    tags: ["React", "TypeScript", "C#", "ASP.NET Core", "SQLite", "ZXing"],
  },
  {
    title: "Portfolio Site",
    period: "danielcobos.dev",
    description:
      "I built this site with Next.js and Tailwind CSS. Vercel builds and deploys the site automatically when changes reach the main branch.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    code: "https://github.com/cobosdaniel/portfolio",
  },
];

const experience = [
  {
    role: "Software Engineering Intern",
    org: "Kutta Technologies",
    period: "Apr 2024 – Aug 2024",
    points: [
      "Modified and extended legacy C++ code to implement requested functionality and resolve software defects.",
      "Developed, tested, and debugged software within a Linux environment.",
      "Collaborated with senior engineers through code reviews, incorporating feedback before submitting pull requests for integration.",
      "Contributed to an Agile software development process while participating throughout the Software Development Life Cycle (SDLC).",
    ],
  },
  {
    role: "Big John's Books Web App",
    org: "Capstone Project",
    period: "Sep 2024 – May 2025",
    points: [
      "Led a 6-person team to design and deliver a digital inventory management system using Flask, MySQL, and cloud infrastructure — shipped two weeks ahead of schedule.",
      "Maintained ~90% story completion across 12 sprints using Taiga, keeping the team aligned on scope, velocity, and delivery milestones.",
      "Built RESTful APIs enabling real-time inventory tracking and improved stock visibility, directly improving operational efficiency for end users.",
    ],
  },
  {
    role: "Food Safety & Quality Director",
    org: "Chick-fil-A",
    period: "Aug 2020 – Present",
    points: [
      "Direct a 10-person team to deliver consistent quality outcomes in a high-volume, compliance-driven environment.",
      "Forecast demand and manage logistics to maintain service levels while minimizing waste.",
      "Improved team throughput and accountability by introducing Agile/Scrum practices to a non-technical operational environment.",
    ],
  },
];

export default function Home() {
  return (
    <div className="font-sans min-h-screen p-8 pb-20 sm:p-20">
      <main className="flex w-full max-w-5xl mx-auto flex-col gap-20">
        {/* Hero */}
        <section className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <Image
            src="/avatar.jpg"
            alt="Daniel Cobos"
            width={180}
            height={180}
            className="rounded-full ring-1 ring-black/10 dark:ring-white/10 object-cover"
            priority
          />
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              Daniel Cobos
            </h1>
            <p className="text-sm sm:text-base text-black/70 dark:text-white/70 mt-1">
              Full-Stack Software Engineer · Founder of Fwitz
            </p>
            <p className="text-sm sm:text-base text-black/60 dark:text-white/60 mt-3 max-w-2xl">
              I build web apps with React and TypeScript, backed by Python and C#.
              My interest in streaming led me to build Fwitz, where Twitch streamers
              can see how viewers spend Channel Points as redemptions happen.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="mailto:cobos.r.daniel@gmail.com"
                className="inline-flex h-10 items-center rounded-xl border px-4 text-sm sm:text-base hover:bg-black/5 dark:hover:bg-white/10 transition"
              >
                Contact
              </Link>
              <Link
                href="https://github.com/cobosdaniel"
                className="inline-flex h-10 items-center rounded-xl border px-4 text-sm sm:text-base hover:bg-black/5 dark:hover:bg-white/10 transition"
                target="_blank"
              >
                GitHub
              </Link>
              <Link
                href="/Daniel Cobos Resume.pdf"
                className="inline-flex h-10 items-center rounded-xl border px-4 text-sm sm:text-base hover:bg-black/5 dark:hover:bg-white/10 transition"
                target="_blank"
              >
                Resume
              </Link>
              <Link
                href="https://www.linkedin.com/in/daniel-r-cobos/"
                className="inline-flex h-10 items-center rounded-xl border px-4 text-sm sm:text-base hover:bg-black/5 dark:hover:bg-white/10 transition"
                target="_blank"
              >
                LinkedIn
              </Link>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section>
          <h2 className="text-xl font-semibold mb-4">Projects</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {projects.map((project) => (
              <article
                key={project.title}
                className="rounded-2xl border p-4 hover:bg-black/5 dark:hover:bg-white/5 transition flex flex-col"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-medium">{project.title}</h3>
                  <span className="text-xs text-black/50 dark:text-white/50 whitespace-nowrap">
                    {project.period}
                  </span>
                </div>
                {project.role && (
                  <p className="text-xs text-black/50 dark:text-white/50 mt-0.5">
                    {project.role}
                  </p>
                )}
                <p className="text-sm text-black/70 dark:text-white/70 mt-1">
                  {project.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-black/5 dark:bg-white/10 px-2 py-0.5 text-xs text-black/60 dark:text-white/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {(project.code || project.live) && (
                  <div className="mt-3 flex gap-4 text-sm">
                    {project.code && (
                      <Link href={project.code} target="_blank" className="underline underline-offset-2">
                        Code
                      </Link>
                    )}
                    {project.live && (
                      <Link href={project.live} target="_blank" className="underline underline-offset-2">
                        Live Demo
                      </Link>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section>
          <h2 className="text-xl font-semibold mb-4">Skills</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="rounded-2xl border p-4">
                <h3 className="font-medium text-sm text-black/60 dark:text-white/60 mb-2">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg bg-black/5 dark:bg-white/10 px-2.5 py-1 text-xs sm:text-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section>
          <h2 className="text-xl font-semibold mb-4">Experience</h2>
          <div className="flex flex-col gap-4">
            {experience.map((job) => (
              <div key={job.role} className="rounded-2xl border p-4">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <h3 className="font-medium">
                    {job.role} <span className="text-black/50 dark:text-white/50">· {job.org}</span>
                  </h3>
                  <span className="text-xs text-black/50 dark:text-white/50 whitespace-nowrap">
                    {job.period}
                  </span>
                </div>
                <ul className="mt-2 list-disc list-inside text-sm text-black/70 dark:text-white/70 space-y-1">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section>
          <h2 className="text-xl font-semibold mb-4">Education</h2>
          <div className="rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
            <h3 className="font-medium">
              B.S. in Software Engineering{" "}
              <span className="text-black/50 dark:text-white/50">
                · Arizona State University · Cum laude, GPA 3.4
              </span>
            </h3>
            <span className="text-xs text-black/50 dark:text-white/50 whitespace-nowrap">
              2025
            </span>
          </div>
        </section>
      </main>

      <footer className="flex flex-wrap items-center justify-center gap-4 text-sm text-black/60 dark:text-white/60 mt-20">
        <Link href="https://github.com/cobosdaniel/portfolio" target="_blank" className="hover:underline">
          View this site&apos;s source
        </Link>
        <span>·</span>
        <span>© {new Date().getFullYear()} Daniel Cobos</span>
      </footer>
    </div>
  );
}
