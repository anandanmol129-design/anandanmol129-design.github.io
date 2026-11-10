import { getCollection } from 'astro:content';

export const formatDate = (date: Date) =>
	date.toLocaleDateString('en-GB', {
		day: 'numeric',
		month: 'short',
		year: 'numeric',
		timeZone: 'UTC',
	});

export const readingTime = (body = '') =>
	Math.max(1, Math.round(body.trim().split(/\s+/).length / 220));

// Essays newest first. Drafts show in `npm run dev` but not in the built site.
export async function getEssays() {
	const essays = await getCollection('essays', ({ data }) =>
		import.meta.env.PROD ? !data.draft : true,
	);
	return essays.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

// Library items, most recently finished first.
export async function getLibrary() {
	const items = await getCollection('library');
	return items.sort((a, b) => b.data.finished.valueOf() - a.data.finished.valueOf());
}

export const hasNotes = (item: { body?: string }) => Boolean(item.body?.trim());

export const typeLabel = { book: 'Book', movie: 'Movie', article: 'Article' } as const;
