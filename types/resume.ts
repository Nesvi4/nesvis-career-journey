export interface Experience {
  company: string;
  role: string;
  location: string;
  start: string;
  end: string;
  bullets: string[];
  category: string;
  emphasis?: "early" | "now";
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  start: string;
  end: string;
}

export interface ResumeData {
  name: string;
  headline: string;
  summary: string;
  links: {
    linkedin?: string | null;
    github?: string | null;
    email?: string | null;
    portfolio?: string | null;
    website?: string | null;
  };
  experience: Experience[];
  education: Education[];
  skills: string[];
}
