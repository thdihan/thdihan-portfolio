---
title: How to write a post
date: 2026-12-24
summary: Everything a Markdown file can do on this blog, from headings and code to tables and pictures.
thumbnail: /uploads/how-to-write-a-post.webp
thumbnailAlt: A Markdown file turning into a finished blog page
topics: [Guide]
sample: true
---

Each post is one Markdown file in `content/blog`. The file name becomes the address, so `my-first-post.md` opens at `/blog/my-first-post`.

## Start with the details

Put these lines at the top of the file:

```yaml
---
title: My first post
date: 2026-12-24
summary: One or two sentences for the list of posts.
topics: [Security, Web]
thumbnail: /uploads/my-first-post.webp
---
```

They are optional. Without them, the blog uses the first heading as the title and the first paragraph as the summary. The date can come from the file name, as in `2026-12-24-my-first-post.md`.

The thumbnail is optional too. It looks best at 1280 x 720, and it also shows when someone shares the post.

Add `draft: true` to keep a post off the site until it is ready.

## Write the text

Leave an empty line between paragraphs. You can use **bold**, _italic_, ~~crossed out~~, `code` and [links](https://www.markdownguide.org/basic-syntax/).

> A quote starts with a > sign.

### Lists

1. Numbered lists keep their order.
2. The numbers are added for you.

- Bullet lists start with a dash.
- Leave two spaces before a dash to put one list inside another.
  - Like this.

A list can also hold tasks:

- [x] Tasks can be done
- [ ] or still open

## Show code

Name the language after the three backticks to add colours:

```ts
type Post = { title: string; date: string };

const newestFirst = (posts: Post[]) =>
  [...posts].sort((a, b) => b.date.localeCompare(a.date));
```

## Add a table

| To write | Type          |
| -------- | ------------- |
| Bold     | `**text**`    |
| A link   | `[text](url)` |
| A title  | `## Title`    |

## Add a picture

Put the picture in `public/uploads`, then write:

```md
![What the picture shows](/uploads/my-picture.webp)
```
