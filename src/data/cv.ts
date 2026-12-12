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
  url?: string;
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
  role: "Mobile Software Engineer",
  platforms: "Android & iOS",
  location: "Porto, Portugal",
  intro: [
    "I build native mobile products for cars, carriers, and sportsbooks — currently Android at Critical TechWorks, working on BMW Group's connected-car features.",
    "Before that I spent two years on iOS in cross-functional Scrum teams: a parental-controls platform used by tier-1 carriers, and Flutter Entertainment's Paddy Power sports betting app.",
  ],
  current: {
    role: "Android Software Engineer",
    company: "Critical TechWorks · BMW Group",
    location: "Porto, Portugal",
    start: "2024-11",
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
        tech: ["Kotlin", "Compose"],
        url: "https://www.youtube.com/watch?v=6rRF-qf0uxo",
      },
      {
        name: "Automated Window",
        summary:
          "Automated Window, also known as Smart Window Opener, is a BMW ConnectedDrive Intelligent Function that opens the driver's window automatically near saved points of interest.",
        highlights: [],
        tech: ["Kotlin", "Compose"],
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
        highlights: [],
        tech: [
          "Swift",
          "UIKit",
          "SwiftUI",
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
    name: "Boss Audio",
    label: "Personal project",
    description:
      "Menu-bar macOS mixer in Swift and SwiftUI that gives every app its own volume and mute, built on Core Audio process taps — no driver or virtual output device — with live level meters and a tested real-time DSP path.",
    tech: ["Swift", "SwiftUI", "Core Audio"],
    url: "https://github.com/22coelho/boss-audio",
  },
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
