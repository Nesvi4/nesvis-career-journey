import type { ResumeData } from "@/types/resume";

export function Footer({ resume }: { resume: ResumeData }) {
  return (
    <footer className="bg-[#2D0A07] text-[#FAF7F2]/60 py-12 px-8 md:px-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="font-[family-name:var(--font-display)] font-bold text-[#FAF7F2] text-xl">
          {resume.name}
        </p>
        <div className="flex items-center gap-6 text-sm">
          {resume.links?.email && (
            <a
              href={`mailto:${resume.links.email}`}
              className="hover:text-[#F1948A] transition-colors"
            >
              Email
            </a>
          )}
          {resume.links?.linkedin && (
            <a
              href={resume.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F1948A] transition-colors"
            >
              LinkedIn
            </a>
          )}
          {resume.links?.github && (
            <a
              href={resume.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F1948A] transition-colors"
            >
              GitHub
            </a>
          )}
        </div>
        <p className="text-xs">Built with Claude Code · Build Beautifully</p>
      </div>
    </footer>
  );
}
