import { getCollection } from 'astro:content';

export async function getNews() {
  const news = await getCollection('news', ({ data }) => !data.draft);
  return news.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
