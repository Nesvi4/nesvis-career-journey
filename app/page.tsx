import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Path } from "@/components/Path";
import { Footer } from "@/components/Footer";
import resumeData from "@/data/resume.json";
import type { ResumeData } from "@/types/resume";

export default function Home() {
  const resume = resumeData as ResumeData;
  return (
    <main>
      <Nav name={resume.name} />
      <Hero resume={resume} />
      <Path resume={resume} />
      <Footer resume={resume} />
    </main>
  );
}
