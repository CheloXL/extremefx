import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getSortedPosts } from '../utils/posts';

export async function GET(context: APIContext) {
  const posts = await getSortedPosts();
  return rss({
    title: "Extreme|FX - Marcelo Volmaro's blog",
    description:
      'Marcelo Volmaro on Programming, User Experience and anything else.',
    site: context.site ?? 'https://www.extremefx.com.ar',
    items: posts.map((post) => ({
      title: post.data.Title,
      pubDate: post.data.Published,
      description: post.data.Lead ?? '',
      link: `/posts/${post.id}/`,
    })),
  });
}
