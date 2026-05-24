import Link from "next/link";
import projectsData from "@/data/projects.json";

interface Project {
  id: string;
  title: string;
  url: string;
  description: string;
  toolsUsed: string[];
  date: string;
}

export default function BuildsPage() {
  const projects = [...(projectsData as Project[])].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <main className="min-h-screen bg-[#FAF7F2] px-8 md:px-16 py-24">
      <div className="max-w-2xl mx-auto">
        <Link
          href="/"
          className="text-sm text-[#C0392B] hover:text-[#7B241C] transition-colors mb-12 inline-block"
        >
          ← back to my journey
        </Link>

        <h1 className="font-[family-name:var(--font-display)] font-black text-[#1A0A09] text-4xl md:text-5xl mb-3">
          My AI Builds
        </h1>
        <p className="text-[#7A4A45] text-lg italic mb-16 leading-relaxed">
          A growing list of what I&apos;ve made and what I&apos;ve used.
        </p>

        {projects.length === 0 ? (
          <div className="text-[#7A4A45]">
            <p className="text-lg mb-2">More builds coming soon ✨</p>
            <p className="text-sm">Check back after the next workshop.</p>
          </div>
        ) : (
          <div className="space-y-12">
            {projects.map((project, i) => (
              <div key={project.id}>
                <h2 className="font-[family-name:var(--font-display)] font-bold text-[#1A0A09] text-2xl mb-2">
                  {project.title}
                </h2>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C0392B] hover:text-[#7B241C] text-sm underline underline-offset-2 block mb-3 transition-colors"
                >
                  {project.url}
                </a>
                <p className="text-[#1A0A09] leading-relaxed mb-3">
                  {project.description}
                </p>
                <p className="text-sm text-[#7A4A45] italic">
                  Tools I used: {project.toolsUsed.join(", ")}
                </p>
                {i < projects.length - 1 && (
                  <hr className="mt-12 border-[#E8D5D0]" />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
