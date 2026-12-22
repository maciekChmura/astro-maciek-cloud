import type { Site, Metadata, Socials } from "@types";

export const SITE: Site = {
  NAME: "maciek.cloud",
  EMAIL: "maciekChmura@protonmail.com",
  NUM_LATEST_ON_HOMEPAGE: 5,
  // Status row on the home page. An empty value hides the item.
  LOCATION: "",
  // IANA name, e.g. "Europe/London". Shows the local time.
  TIMEZONE: "",
  NOW_BUILDING: "",
};

export const HOME: Metadata = {
  TITLE: "Home",
  DESCRIPTION: "Maciek Chmura, AI-first builder. I build and ship software with AI agents.",
};

// The home page shows one of these at random. The first one is also on public/og.png,
// and it is what people see without JavaScript.
export const JOB_TITLES = [
  "AI-first builder",
  "AI-first developer",
  "AI rainmaker",
  "AI-native engineer",
  "Agent wrangler",
];

export const BLOG: Metadata = {
  TITLE: "Blog",
  DESCRIPTION: "A collection of articles on topics I am passionate about.",
};

export const WORK: Metadata = {
  TITLE: "Work",
  DESCRIPTION: "Where I have worked and what I have done.",
};

export const SOFTWARE: Metadata = {
  TITLE: "Software",
  DESCRIPTION: "Products I build, code I share, and experiments.",
};

// The sections of the Software page, in order. Each item picks one with its "section" field.
export const SOFTWARE_SECTIONS = [
  { id: "products", title: "Products", item: "Product", description: "Apps I build and sell." },
  { id: "opensource", title: "Open source", item: "Open source", description: "Code anyone can use." },
  { id: "experiments", title: "Experiments", item: "Experiment", description: "Things I build to try an idea." },
] as const;

export const SOCIALS: Socials = [
  { 
    NAME: "twitter-x",
    LABEL: "X",
    HREF: "https://x.com/maciekChmura",
  },
  { 
    NAME: "github",
    LABEL: "GitHub",
    HREF: "https://github.com/maciekChmura"
  },
  { 
    NAME: "linkedin",
    LABEL: "LinkedIn",
    HREF: "https://www.linkedin.com/in/maciekchmura/",
  }
];
