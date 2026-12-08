export type Media = {
  type: "video" | "image";
  src: string;
  title: string;
  poster?: string;
};

export type Product = {
  name: string;
  summary: string;
  highlights: string[];
  tech: string[];
};

export type Experience = {
  company: string;
  role: string;
  start: string;
  end: string | null;
  products: Product[];
  media?: Media;
};

export type Project = {
  name: string;
  label: string;
  description: string;
  tech: string[];
  url: string;
};

export const profile = {
  name: "Tiago Coelho",
  role: "Android Software Engineer",
  location: "Porto, Portugal",
  intro: [
    "Software engineer based in Porto. I've worked in cross-functional SCRUM teams on native products across automotive, telecom, sports betting, and hospitality — from BMW Group's connected-car software to a parental-controls platform used by tier-1 carriers and a global sports betting product.",
  ],
  current: {
    role: "Android Software Engineer",
    company: "Critical TechWorks · BMW Group",
    location: "Porto, Portugal",
  },
  links: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/tiago-coelho22/",
    },
    {
      label: "GitHub",
      href: "https://github.com/22coelho",
    },
  ],
};

export const experience: Experience[] = [
  {
    company: "Critical TechWorks",
    role: "Android Software Engineer",
    start: "2024-11",
    end: null,
    products: [
      {
        name: "Routines · BMW Intelligent Personal Assistant",
        summary:
          "Routines is a feature of BMW Group's IPA (Intelligent Personal Assistant) that lets drivers automate combinations of vehicle functions for recurring situations.",
        highlights: [],
        tech: ["Kotlin"],
      },
      {
        name: "Automated Window",
        summary:
          "Automated Window, also known as Smart Window Opener, is a BMW ConnectedDrive Intelligent Function that opens the driver's window automatically near saved points of interest.",
        highlights: [],
        tech: ["Kotlin"],
      },
    ],
  },
  {
    company: "Smith Micro Software",
    role: "iOS Software Engineer",
    start: "2023-09",
    end: "2024-08",
    products: [
      {
        name: "SafePath",
        summary:
          "A white-label location and parental-controls platform that mobile carriers brand and offer to their customers. I worked on the iOS app in one of the product's main cross-functional feature teams, alongside backend and Android engineers.",
        highlights: [
          "Built iOS features with Swift, UIKit, and SwiftUI for a white-label app deployed by tier-1 and tier-2 carriers.",
          "Implemented asynchronous flows using async/await, closures, and delegates.",
          "Worked with Firebase, Jenkins/Bamboo, Bitbucket, Jira, and Confluence in a Scrum team.",
        ],
        tech: [
          "Swift",
          "UIKit",
          "SwiftUI",
          "Firebase",
          "Jenkins",
          "Bamboo",
          "Bitbucket",
          "Jira",
          "Confluence",
          "Scrum",
        ],
      },
    ],
  },
  {
    company: "Blip.pt",
    role: "iOS Software Developer",
    start: "2022-08",
    end: "2023-05",
    products: [
      {
        name: "Paddy Power iOS app",
        summary:
          "The Paddy Power sports betting app, part of Flutter Entertainment. I worked on native iOS features with Swift and SwiftUI at Blip.pt, Flutter Entertainment's Porto engineering hub, in a cross-functional Scrum team.",
        highlights: [],
        tech: ["Swift", "SwiftUI"],
      },
    ],
  },
  {
    company: "e-GDS Global Distribution Solutions",
    role: "Mobile Developer",
    start: "2022-03",
    end: "2022-06",
    products: [
      {
        name: "Hotel management backoffice",
        summary:
          "A multiplatform backoffice application for hotel management. I worked on the mobile app with C# and React.",
        highlights: [],
        tech: ["C#", "React"],
      },
    ],
  },
];

export const education = {
  degree: {
    title: "BSc in Informatics Engineering",
    institution: "ESTG — Polytechnic Institute of Porto",
    years: "2019 – 2022",
  },
  certifications: [
    {
      name: "Swift 5: Protocol-Oriented Programming",
    },
  ],
};

export const projects: Project[] = [
  {
    name: "Unbounded",
    label: "Personal project",
    description:
      "Solo-built arcade circuit racer in Unity 6 and C#, with a handbrake drift mechanic, automated scene generation, and EditMode/PlayMode test suites.",
    tech: ["Unity", "C#"],
    url: "https://github.com/22coelho/unbounded",
  },
];

const monthNames = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function formatMonth(iso: string): string {
  const [year, month] = iso.split("-").map(Number);
  return `${monthNames[month - 1]} ${year}`;
}

export function formatRange(start: string, end: string | null): string {
  return `${formatMonth(start)} – ${end ? formatMonth(end) : "Present"}`;
}
