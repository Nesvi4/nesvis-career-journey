import type { ResumeData } from "@/types/resume";

export function Hero({ resume }: { resume: ResumeData }) {
  return (
    <section
      className="min-h-screen flex flex-col justify-center relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #4A0E0A 0%, #7B241C 25%, #C0392B 55%, #E74C3C 80%, #F1948A 100%)",
      }}
    >
      {/* Spotlight radial — simulates overhead light */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 40% 30%, rgba(255,255,255,0.12) 0%, transparent 70%)",
        }}
      />
      {/* Decorative depth circles */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-10"
        style={{ background: "radial-gradient(circle, #FAF7F2 0%, transparent 70%)", transform: "translate(30%, -30%)" }} />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-10"
        style={{ background: "radial-gradient(circle, #FAF7F2 0%, transparent 70%)", transform: "translate(-30%, 30%)" }} />

      <div className="max-w-7xl mx-auto px-8 md:px-16 py-32 relative z-10">
        <p className="text-[#F1948A] font-[family-name:var(--font-body)] font-medium tracking-widest uppercase text-sm mb-6"
          style={{ textShadow: "0 1px 4px rgba(0,0,0,0.3)" }}>
          Hello, I&apos;m
        </p>
        <h1
          className="font-[family-name:var(--font-display)] font-black text-[#FAF7F2] leading-none mb-6"
          style={{
            fontSize: "clamp(3.5rem, 10vw, 8rem)",
            textShadow:
              "0 1px 0 rgba(255,255,255,0.15), 0 4px 8px rgba(0,0,0,0.4), 0 12px 32px rgba(0,0,0,0.3)",
          }}
        >
          {resume.name}
        </h1>
        <p className="font-[family-name:var(--font-display)] font-normal text-[#FAF7F2]/80 text-xl md:text-2xl max-w-3xl leading-relaxed mb-8"
          style={{ textShadow: "0 2px 8px rgba(0,0,0,0.3)" }}>
          {resume.headline}
        </p>
        <p className="font-[family-name:var(--font-body)] font-light text-[#FAF7F2]/70 text-lg max-w-2xl leading-relaxed mb-12">
          {resume.summary.split(". ").slice(0, 2).join(". ") + "."}
        </p>
        <div className="flex flex-wrap gap-4">
          {resume.links?.linkedin && (
            <a
              href={resume.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#FAF7F2] text-[#C0392B] font-semibold px-8 py-3 rounded-full text-sm transition-all hover:scale-105 active:scale-95"
              style={{
                boxShadow: "0 4px 0 rgba(0,0,0,0.25), 0 8px 20px rgba(0,0,0,0.2)",
              }}
            >
              Connect on LinkedIn →
            </a>
          )}
          <a
            href={`mailto:${resume.links?.email}`}
            className="inline-flex items-center gap-2 border-2 border-[#FAF7F2]/40 text-[#FAF7F2] font-semibold px-8 py-3 rounded-full text-sm transition-all hover:scale-105 active:scale-95 hover:border-[#FAF7F2]"
            style={{
              boxShadow: "0 4px 0 rgba(0,0,0,0.2), 0 8px 20px rgba(0,0,0,0.15)",
            }}
          >
            Get in touch
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#FAF7F2]/50 text-xs tracking-widest uppercase">
        <span>Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-[#FAF7F2]/50 to-transparent" />
      </div>
    </section>
  );
}
