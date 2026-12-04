import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { isPublishedPost } from '../utils/posts';

export async function GET(context) {
  const posts = await getCollection('blog', isPublishedPost);
  return rss({
    title: 'James Aworo',
    description: 'Notes on software engineering, architecture, and building useful products.',
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.publishedAt,
      link: `/blog/${post.id}`
    }))
  });
}
