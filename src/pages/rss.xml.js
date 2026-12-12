import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { site } from '../site.config';
import { BLOG_NAME, postTitle } from '../lib/post';

export async function GET(context) {
  const posts = (await getCollection('blog', (e) => !e.data.draft))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  return rss({
    title: `${BLOG_NAME} | ${site.name}`,
    description: 'I guide you through your next level of growth, from customer economics to exit value, so you can run your business predictably and profitably.',
    site: context.site,
    items: posts.map((p) => ({
      title: postTitle(p.data),
      description: p.data.description,
      pubDate: p.data.date,
      link: `/blog/${p.id}/`,
    })),
  });
}
