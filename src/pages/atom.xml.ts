import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { siteConfig } from '../config/site';

export async function GET(context: APIContext) {
  const posts = await getCollection('posts');
  const talks = await getCollection('talks');

  const items = [
    ...posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.description,
      link: `/writing/${post.id}/`,
    })),
    ...talks.map((talk) => ({
      title: `${talk.data.title} (${talk.data.event})`,
      pubDate: talk.data.date,
      description: talk.data.description,
      link: `/talks/${talk.id}/`,
    })),
  ].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

  return rss({
    title: siteConfig.title,
    description: siteConfig.description,
    site: context.site ?? siteConfig.url,
    items,
  });
}
