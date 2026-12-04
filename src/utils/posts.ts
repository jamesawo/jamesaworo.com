import type { CollectionEntry } from 'astro:content';

/**
 * A post is public only when it is explicitly published and its publication
 * date has arrived. Future-dated posts require a new site build to go live.
 */
export function isPublishedPost({ data }: CollectionEntry<'blog'>): boolean {
  return data.published && data.publishedAt.valueOf() <= Date.now();
}
