export const profile = {
  name: "Micah Stalberg",
  firstName: "Micah",
  role: "Software Engineer",
  specialties: "Full-Stack · Cloud Infrastructure · Microsoft 365 & IT",
  location: "Central Oregon",
  email: "micahrain2000@gmail.com",
  github: { handle: "18mstalberg", url: "https://github.com/18mstalberg" },
  linkedin: {
    handle: "micah-stalberg",
    url: "https://www.linkedin.com/in/micah-stalberg-490101182/",
  },
  headline: "I turn customer problems into production systems.",
  intro:
    "I work directly with clients to scope, build, and deploy full-stack applications and cloud infrastructure. I can also handle your Microsoft 365 and IT needs, from accounts and email to DNS and the support calls when something breaks.",
  // PDF in /public. Set to undefined to hide the download button.
  resumeFile: "resume.pdf" as string | undefined,
};

// Technologies shown in the hero strip. Names must exist in lib/tech.tsx.
export const heroStack = [
  "TypeScript",
  "React",
  "Ruby on Rails",
  "Python",
  "PostgreSQL",
  "AWS",
  "Terraform",
  "Docker",
  "Microsoft 365",
  "Entra ID",
];

export type Stat = {
  value: string;
  label: string;
  icon: "calendar" | "graduation";
};

export const stats: Stat[] = [
  { value: "3+ yrs", label: "Shipping production software", icon: "calendar" },
  { value: "4.0", label: "GPA, B.S. Computer Science", icon: "graduation" },
];
