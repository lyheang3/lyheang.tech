/**
 * Portfolio copy. The page reads this file.
 * Leave a link href empty to hide it.
 */

export type SocialKind = "github" | "linkedin" | "instagram" | "email";

export type SocialLink = {
  kind: SocialKind;
  label: string;
  href: string;
};

export type Project = {
  id: string;
  title: string;
  role: string;
  year: string;
  summary: string;
  href?: string;
};

export type VolunteerItem = {
  id: string;
  role: string;
  organization: string;
  period: string;
  category?: string;
  summary: string;
  recognition?: string;
  href?: string;
};

export type EducationItem = {
  id: string;
  school: string;
  degree: string;
  period: string;
  detail?: string;
  badge?: string;
  href?: string;
};

export type CertificationItem = {
  id: string;
  title: string;
  issuer: string;
  issued: string;
  credentialId?: string;
  href?: string;
};

export type Skill = {
  id: string;
  label: string;
  detail?: string;
  familiarity: "working" | "exploring";
  /** How many of eight segments to fill. A relative visual weight, not a score. */
  segments: number;
};

export const profile = {
  fullName: "Leng Lyheang",
  displayName: "Lyheang",
  role: "Software Engineering Student & Developer",
  statement: "“Building things, exploring systems, and learning how technology works.”",
  location: "Phnom Penh, Cambodia",
  school: "CamTech University",
  email: "contact@lyheang.tech",
};

export const socials: SocialLink[] = [
  { kind: "github", label: "GitHub", href: "https://github.com/lyheang3" },
  { kind: "linkedin", label: "LinkedIn", href: "https://linkedin.com/in/Lyheang" },
  { kind: "instagram", label: "Instagram", href: "https://instagram.com/lyheang.xyz" },
  { kind: "email", label: "Email", href: "mailto:contact@lyheang.tech" },
];

export const projects: Project[] = [
  {
    id: "kappy",
    title: "Kappy",
    role: "Software Engineering Intern",
    year: "Oct 2026 – Present · Ongoing (1 mo)",
    summary:
      "Software engineering internship contributing to KAPPY, an innovative Phnom Penh mobile platform connecting users with local restaurants, cafés, bars, exclusive deals, and digital reward stamps.",
    href: "https://kappy-app.com/",
  },
  {
    id: "cashew",
    title: "Autonomous Cashew Mobile Robot Collector",
    role: "System & Software Technical Lead",
    year: "Sep 2026 – Present · Ongoing",
    summary:
      "Student Robotics Team developing an autonomous mobile robot designed to identify and collect cashews in agricultural fields.",
  },
  {
    id: "scc",
    title: "Smile of Cambodian Children",
    role: "Website Developer",
    year: "Apr – May 2026 · 2 mos",
    summary:
      "Developed and launched the official bilingual website for Smile of Cambodian Children (SCC), a charity initiative organized by CamEd Business School that successfully raised over $2,000 for rural communities in Siem Reap.",
    href: "https://scc-charity.com/",
  },
];

export const volunteering: VolunteerItem[] = [
  {
    id: "graphic-designer",
    role: "Graphic Designer",
    organization: "CamTech University",
    period: "Oct 2026 · 1 mo",
    recognition: "Certificate of Appreciation",
    summary:
      "Volunteered as a Graphic Designer for the New World Order Conference 2026 at CamTech University. Contributed to the event's visual communication through graphic design, helping create materials that supported its promotion and presentation.",
  },
  {
    id: "student-consultant",
    role: "Student Consultant",
    organization: "CamTech University",
    period: "Sep 2026 – Oct 2026 · 2 mos",
    category: "Education",
    summary:
      "Volunteered as a Student Consultant at CamTech University, supporting fellow students by providing guidance, sharing university information, and helping them navigate academic questions while strengthening communication and active listening skills.",
  },
  {
    id: "scc-charity",
    role: "Web Developer",
    organization: "CamEd Business School",
    period: "Apr 2026 – May 2026 · 2 mos",
    category: "Smile of Cambodian Children",
    summary:
      "Contributed to Smile of Cambodian Children (SCC) by developing and launching its official website (scc-charity.com). The initiative successfully raised over $2,000 to support children in rural communities in Siem Reap.",
    href: "https://scc-charity.com/",
  },
];

export const education = {
  school: "CamTech University",
  degree: "Bachelor of Engineering, Computer Software Engineering",
  period: "Nov 2025 – Nov 2029 (Expected) · Year 2",
};

export const educationList: EducationItem[] = [
  {
    id: "camtech",
    school: "CamTech University",
    degree: "Bachelor of Engineering, Computer Software Engineering",
    period: "Nov 2025 – Nov 2029",
    detail: "Year 2",
  },
  {
    id: "hku",
    school: "The University of Hong Kong",
    degree: "Summer Program, Asian Science Camp 2026",
    period: "Aug 2026",
    detail: "Participant in intensive scientific lectures and collaborative research sessions",
  },
  /*
  {
    id: "ace",
    school: "Australian Centre for Education (ACE)",
    degree: "Business Communication Skills",
    period: "Mar 2026 – Jun 2026",
    detail: "Grade: 84/100",
  },
  {
    id: "sovannaphumi",
    school: "Sovannaphumi School, Cambodia",
    degree: "High School Diploma",
    period: "Sep 2022 – Jul 2025",
  },
  */
];

export const certifications: CertificationItem[] = [
  {
    id: "cic2024",
    title: "Cambodia Innovation Challenge 2024 Powered by Launch Pad - AI for Impact",
    issuer: "Western Sydney University",
    issued: "Issued Oct 2024",
    credentialId: "119994338",
    href: "https://www.credential.net/de46a10c-93bc-4afe-80e7-b57ab775e12a",
  },
  {
    id: "asc2026",
    title: "Asian Science Camp 2026",
    issuer: "The University of Hong Kong",
    issued: "Issued Aug 2026",
  },
];

export const skills: Skill[] = [
  {
    id: "web",
    label: "Web Development",
    detail: "React, JavaScript, Node.js",
    familiarity: "working",
    segments: 6,
  },
  {
    id: "programming",
    label: "Programming",
    detail: "C, C++, Python",
    familiarity: "working",
    segments: 5,
  },
  {
    id: "linux",
    label: "Linux & Infrastructure",
    familiarity: "working",
    segments: 4,
  },
  {
    id: "networking",
    label: "Networking",
    familiarity: "working",
    segments: 4,
  },
  {
    id: "ai",
    label: "AI & Robotics",
    familiarity: "exploring",
    segments: 2,
  },
];

export const familiarityLabel = {
  working: "Working with",
  exploring: "Exploring",
} as const;
