import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

export async function getSortedPosts(): Promise<Post[]> {
  const posts = await getCollection('posts');
  return posts.sort(
    (a, b) => b.data.Published.valueOf() - a.data.Published.valueOf()
  );
}

export function slugifyTag(tag: string): string {
  return tag.trim().toLowerCase().replace(/\s+/g, '-');
}

export interface TagInfo {
  name: string;
  slug: string;
  count: number;
}

export async function getTagStats(): Promise<TagInfo[]> {
  const posts = await getSortedPosts();
  const map = new Map<string, TagInfo>();

  for (const post of posts) {
    for (const rawTag of post.data.Tags) {
      const slug = slugifyTag(rawTag);
      const existing = map.get(slug);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(slug, { name: rawTag, slug, count: 1 });
      }
    }
  }

  return Array.from(map.values()).sort(
    (a, b) => b.count - a.count || a.name.localeCompare(b.name)
  );
}

export function formatPostDate(date: Date): {
  iso: string;
  day: string;
  monthYear: string;
} {
  const iso = date.toISOString().slice(0, 10);
  const day = String(date.getUTCDate());
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];
  const month = months[date.getUTCMonth()];
  const year = String(date.getUTCFullYear()).slice(-2);
  return { iso, day, monthYear: `${month} ${year}` };
}
