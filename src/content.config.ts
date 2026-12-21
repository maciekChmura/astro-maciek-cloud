import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().optional()
  }),
});

const work = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/work" }),
  schema: z.object({
    company: z.string(),
    // The agency or contractor, when the work was for a client: "Patronus AI via Acaisoft".
    via: z.string().optional(),
    role: z.string(),
    // The team or area, shown under the role.
    focus: z.string().optional(),
    dateStart: z.coerce.date(),
    dateEnd: z.union([z.coerce.date(), z.string()]),
  }),
});

// One file per app, package or experiment. The sections are listed in SOFTWARE_SECTIONS (src/consts.ts).
const software = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/software" }),
  schema: z.object({
    title: z.string(),
    // One sentence under the name.
    description: z.string().optional(),
    section: z.enum(["products", "opensource", "experiments"]),
    // Not shown. It only sets the order: the newest app is first, here and in Latest on the home page.
    date: z.coerce.date(),
    // A square image in public/, such as "/software/timecube.png". Without it, the first letter of the name is shown.
    logo: z.string().optional(),
    // The logo is already a full square app icon: it fills the tile, with no white edge.
    logoFull: z.boolean().optional(),
    url: z.string().optional(),
    repoURL: z.string().optional(),
    status: z.string().optional(),
    draft: z.boolean().optional(),
  }),
});

export const collections = { blog, work, software };
