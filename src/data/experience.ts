export type Experience = {
  id: string;
  organization: string;
  role: string;
  period: string;
  highlights: string[];
};

export const experiences: Experience[] = [
  {
    id: "idx-cloud",
    organization: "IDX Exchange",
    role: "AWS Cloud Engineer Intern",
    period: "September 2026 – December 2026",
    highlights: [
      "Practiced AWS deployment using PropertyLite, a sample real estate application supplied by IDX.",
      "Helped teammates work through weekly assignments and shared feedback in team meetings.",
    ],
  },
  {
    id: "1",
    organization: "IDX Exchange",
    role: "Software Development Engineer Intern",
    period: "June 2026 – September 2026",
    highlights: [
      "Built an individual full-stack property search application using React, Express, and MySQL.",
      "Implemented validated filtering, allowlisted sorting, and server-side pagination.",
      "Developed 68 automated tests across backend and frontend; backend tests used a mocked database.",
    ],
  },
  {
    id: "2",
    organization: "North Plains Volunteer Network",
    role: "Full-Stack Developer, PSU Sponsored Capstone",
    period: "Summer 2026 – Fall 2026",
    highlights: [
      "Worked on a five-person team extending VolunteerNet.org for a nonprofit that connects seniors with volunteers.",
      "Added three dashboard metrics and enabled administrators to create and claim service requests.",
      "Presented the system architecture and request lifecycle at the final capstone presentation.",
    ],
  },
];
