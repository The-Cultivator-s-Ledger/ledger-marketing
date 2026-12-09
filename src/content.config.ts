
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const articleSchema = z.object({
  title: z.string(),
  description: z.string(),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  resourceType: z.enum(["explanation", "deep-dive", "tool"]),
  topics: z.array(z.string()).optional(),
});

const published = defineCollection({
  loader: glob({
    base: "./content/published",
    pattern: "**/*.md",
  }),
  schema: articleSchema,
});

const drafts = defineCollection({
  loader: glob({
    base: "./content/drafts",
    pattern: "**/*.md",
  }),
  schema: articleSchema,
});

export const collections = {
  published,
  drafts,
};
