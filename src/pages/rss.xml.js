import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { profile } from '../config/profile';

export async function GET(context) {
  const articles = (await getCollection('blog', ({ data }) => !data.draft))
    .sort((first, second) => second.data.published.getTime() - first.data.published.getTime());
  return rss({
    title: `${profile.name} technical blog`,
    description: 'Technical articles on backend engineering and distributed systems.',
    site: context.site,
    items: articles.map((article) => ({
      title: article.data.title,
      description: article.data.description,
      pubDate: article.data.published,
      link: `blog/${article.id}/`,
    })),
  });
}
