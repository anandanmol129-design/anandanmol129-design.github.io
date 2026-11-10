import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Main writing. One Markdown file per essay in src/content/essays/.
const essays = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/essays' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		date: z.coerce.date(),
		updated: z.coerce.date().optional(),
		tags: z.array(z.string()).default([]),
		draft: z.boolean().default(false),
	}),
});

// Books, movies and articles. One Markdown file per item in src/content/library/.
// `take` is a short inline comment. Anything written in the body below the
// frontmatter becomes a longer notes page for that item.
const library = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/library' }),
	schema: z.object({
		title: z.string(),
		creator: z.string(),
		type: z.enum(['book', 'movie', 'article']),
		year: z.number().optional(),
		finished: z.coerce.date(),
		favourite: z.boolean().default(false),
		url: z.url().optional(),
		take: z.string().optional(),
		// File name (without .md) of an essay this item prompted.
		essay: z.string().optional(),
	}),
});

// All projects live in one file: src/content/projects.yaml.
const projects = defineCollection({
	loader: file('./src/content/projects.yaml'),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		status: z.enum(['active', 'finished', 'paused']),
		year: z.number(),
		url: z.url().optional(),
		repo: z.url().optional(),
	}),
});

export const collections = { essays, library, projects };
