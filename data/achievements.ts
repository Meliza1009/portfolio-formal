type Achievement = { result: string; event: string; context: string; detail?: string };

export const achievements: readonly Achievement[] = [
  { result: "1st Prize", event: "Synth and Steel", context: "Riti 11.0 · Ideathon", detail: "AI for Safer Workplaces" },
  { result: "2nd Prize", event: "Adi Shankara AI Innovation Hackathon", context: "PRISM" },
  { result: "3rd Prize", event: "TinkerHack 3.0", context: "FreshTrack" },
  { result: "Top 8 among 2,000 participants", event: "Vicodathon: Vibecoding Challenge", context: "AB Talks Website Redesign" },
] as const;

export const certifications = ["IBM SkillsBuild — Agentic AI", "Intel — AI Certification", "ICT Academy Kerala — MERN Full Stack", "NASSCOM Digital 101 — Silver", "IEEE Technical Workshops"] as const;

export const scholarship = { name: "QWEEN Scholarship", organization: "Quantiphi / Smile Foundation" } as const;
