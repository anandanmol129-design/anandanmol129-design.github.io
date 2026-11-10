import rss from '@astrojs/rss';
import { site } from '../site';
import { getEssays } from '../utils';

// Essays only: Library entries are deliberately left out of the feed.
export async function GET(context) {
	const essays = await getEssays();
	return rss({
		title: site.name,
		description: site.tagline,
		site: context.site,
		items: essays.map((essay) => ({
			title: essay.data.title,
			description: essay.data.description,
			pubDate: essay.data.date,
			link: `/essays/${essay.id}/`,
		})),
	});
}
