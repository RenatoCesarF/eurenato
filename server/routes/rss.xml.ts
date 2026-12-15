import { Feed } from "feed";
import { marked } from 'marked'
import type { MinimarkTree } from 'minimark'
import { stringify } from 'minimark/stringify'

export default defineEventHandler(async (event) => {
  const posts = await queryCollection(event, 'blog').all()
  const baseUrl = 'https://eurenato.com';

  const feed = new Feed({
    title: "EuRenato",
    description: "Meu portfólio artistico",
    id: baseUrl,
    link: baseUrl,
    language: "pt",
    image: "https://eurenato.com/assets/projects/eu-renato.png",
    favicon: "https://eurenato.com/favicon.ico",
    copyright: "All rights reserved 2026, Renato Cesar",
    generator: "https://github.com/jpmonette/feed",
    feedLinks: {
      rss: `${baseUrl}/rss.xml`,
    },
    author: {
      name: "Renato Cesar",
      email: "re.fbarcellos@hotmail.com",
    },
  });

  for (const post of posts) {
    const [day, month, year] = post.date.split('/').map(Number) as [number, number, number]
    const date = new Date(year, month - 1, day)

    const markdown = stringify(post.body as unknown as MinimarkTree)
    const content = await marked.parse(markdown)

    feed.addItem({
      title: post.title,
      id: post.id,
      link: `${baseUrl}${post.path}`,
      description: post.description,
      content: content,
      author: [
        {
          name: "Renato Cesar",
          email: "re.fbarcellos@hotmail.com",
        },
      ],
      date: date,
    });

  }

  feed.addCategory("tecnologia");
  feed.addCategory("politica");
  feed.addCategory("trabalho");
  feed.addCategory("internet");

  setResponseHeader(event, 'Content-Type', 'application/rss+xml; charset=utf-8')
  return feed.rss2()
});
