export type Site = {
  NAME: string;
  EMAIL: string;
  NUM_LATEST_ON_HOMEPAGE: number;
  LOCATION: string;
  TIMEZONE: string;
  NOW_BUILDING: string;
};

export type Metadata = {
  TITLE: string;
  DESCRIPTION: string;
};

export type Socials = {
  NAME: string;
  LABEL: string;
  HREF: string;
}[];
