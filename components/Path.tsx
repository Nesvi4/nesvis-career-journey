import type { ResumeData } from "@/types/resume";
import { MilestoneCard } from "./MilestoneCard";

function getIconName(role: string, company: string): string {
  const text = (role + " " + company).toLowerCase();
  if (text.includes("market") || text.includes("content") || text.includes("social") || text.includes("digital")) return "Megaphone";
  if (text.includes("sales") || text.includes("consult")) return "TrendingUp";
  if (text.includes("engineer") || text.includes("develop") || text.includes("tech") || text.includes("code")) return "Code";
  if (text.includes("design") || text.includes("creative")) return "Palette";
  if (text.includes("teach") || text.includes("ambassador") || text.includes("educat") || text.includes("student")) return "GraduationCap";
  if (text.includes("product") || text.includes("strateg")) return "Compass";
  if (text.includes("found") || text.includes("ngo") || text.includes("startup")) return "Rocket";
  if (text.includes("research") || text.includes("analys")) return "Search";
  if (text.includes("operat") || text.includes("manag")) return "Settings";
  if (text.includes("volunteer") || text.includes("unstoppable")) return "Heart";
  if (text.includes("model united") || text.includes("mun") || text.includes("director") || text.includes("organis")) return "Users";
  if (text.includes("book") || text.includes("write")) return "BookOpen";
  return "Sparkles";
}

function formatDate(d: string): string {
  if (!d || d === "Present") return "Present";
  const [year, month] = d.split("-");
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return month ? `${months[parseInt(month) - 1]} ${year}` : year;
}

export function Path({ resume }: { resume: ResumeData }) {
  const experiences = [...resume.experience].reverse();

  return (
    <section className="py-24 px-8 md:px-16" style={{ background: "linear-gradient(180deg, #C0392B 0%, #7B241C 60%, #4A0E0A 100%)" }}>
      <div className="max-w-7xl mx-auto">
        <h2
          className="font-[family-name:var(--font-display)] font-black mb-4"
          style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#FAF7F2" }}
        >
          The Journey
        </h2>
        <p className="text-[#FAF7F2]/70 text-lg mb-16 max-w-xl">
          Every role, every turning point. Scroll to see the story unfold.
        </p>

        <div className="relative">
          {/* Decorative curved path */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[3px] pointer-events-none" aria-hidden>
            <div className="w-full h-full bg-gradient-to-b from-transparent via-[#C0392B]/40 to-transparent" />
          </div>

          <div className="space-y-10 relative">
            {/* About milestone */}
            <div className="md:w-[calc(50%-2rem)] md:ml-auto md:pl-8">
              <MilestoneCard
                iconName="Sparkles"
                title="About Nesvi"
                meta="The person behind the path"
                variant="about"
              >
                {resume.education.length > 0 && (
                  <div className="mt-3 space-y-1">
                    {resume.education.slice(0, 2).map((edu, i) => (
                      <p key={i} className="text-sm text-white/70">
                        <span className="font-medium text-white">{edu.institution}</span>
                        {" · "}{edu.degree.split("(")[0].trim()}{" · "}{edu.end}
                      </p>
                    ))}
                  </div>
                )}
              </MilestoneCard>
            </div>

            {/* Section label: Work Experience */}
            <div className="flex items-center gap-4 py-2">
              <div className="h-px flex-1 bg-white/20" />
              <span className="text-xs font-bold text-white uppercase tracking-widest px-3 py-1 bg-white/10 rounded-full border border-white/30">
                Work Experience
              </span>
              <div className="h-px flex-1 bg-white/20" />
            </div>

            {/* Work experience milestones */}
            {experiences.filter(e => e.category === "Work Experience").map((exp, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={i}
                  className={`md:w-[calc(50%-2rem)] ${isLeft ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"}`}
                >
                  <MilestoneCard
                    iconName={getIconName(exp.role, exp.company)}
                    title={`${exp.role} · ${exp.company}`}
                    meta={`${formatDate(exp.start)} – ${formatDate(exp.end)}${exp.location ? ` · ${exp.location}` : ""}`}
                    bullets={exp.bullets.slice(0, 1)}
                    emphasis={exp.emphasis}
                    variant="work"
                  />
                </div>
              );
            })}

            {/* Section label: Voluntary */}
            <div className="flex items-center gap-4 py-2">
              <div className="h-px flex-1 bg-white/20" />
              <span className="text-xs font-bold text-white/80 uppercase tracking-widest px-3 py-1 bg-white/10 rounded-full border border-white/20">
                Voluntary & Community
              </span>
              <div className="h-px flex-1 bg-white/20" />
            </div>

            {/* Voluntary experience milestones */}
            {experiences.filter(e => e.category !== "Work Experience").map((exp, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={i}
                  className={`md:w-[calc(50%-2rem)] ${isLeft ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"}`}
                >
                  <MilestoneCard
                    iconName={getIconName(exp.role, exp.company)}
                    title={`${exp.role} · ${exp.company}`}
                    meta={`${formatDate(exp.start)} – ${formatDate(exp.end)}${exp.location ? ` · ${exp.location}` : ""}`}
                    bullets={exp.bullets.slice(0, 1)}
                    emphasis={exp.emphasis}
                    variant="voluntary"
                  />
                </div>
              );
            })}

            {/* Skills milestone */}
            <div className="md:w-[calc(50%-2rem)] md:mr-auto md:pr-8">
              <MilestoneCard iconName="Sparkles" title="Skills & Tools" meta="What I bring to the table" variant="skills">
                <div className="flex flex-wrap gap-2 mt-3">
                  {resume.skills.map((skill, i) => (
                    <span
                      key={i}
                      className={`text-xs font-medium px-3 py-1 rounded-full ${
                        skill === "Claude Code" || skill === "vibe coding"
                          ? "bg-white text-[#C0392B] font-bold"
                          : "bg-white/10 text-white/80 border border-white/20"
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </MilestoneCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
