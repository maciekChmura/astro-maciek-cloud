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
  DESCRIPTION: "Hi, I'm Maciek Chmura, this is my personal page",
};

export const BLOG: Metadata = {
  TITLE: "Blog",
  DESCRIPTION: "A collection of articles on topics I am passionate about.",
};

export const WORK: Metadata = {
  TITLE: "Work",
  DESCRIPTION: "Where I have worked and what I have done.",
};

export const PROJECTS: Metadata = {
  TITLE: "Projects",
  DESCRIPTION: "A collection of my projects, with links to repositories and demos.",
};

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
