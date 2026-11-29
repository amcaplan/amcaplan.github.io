import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { siteConfig } from '../config/site';

export const GET: APIRoute = async () => {
  const posts = (await getCollection('posts')).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );
  const talks = (await getCollection('talks')).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );

  const payload = {
    site: {
      author: siteConfig.author,
      title: siteConfig.title,
      tagline: siteConfig.tagline,
      url: siteConfig.url,
    },
    entries: [
      ...posts.map((p) => ({
        type: 'post' as const,
        slug: p.id,
        url: `/writing/${p.id}/`,
        title: p.data.title,
        date: p.data.date.toISOString(),
        description: p.data.description,
        tags: p.data.tags,
      })),
      ...talks.map((t) => ({
        type: 'talk' as const,
        slug: t.id,
        url: `/talks/${t.id}/`,
        title: t.data.title,
        event: t.data.event,
        date: t.data.date.toISOString(),
        description: t.data.description,
        tags: t.data.tags,
      })),
    ],
  };

  return new Response(JSON.stringify(payload, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
