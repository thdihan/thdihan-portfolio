# thdihan-portfolio

Portfolio of Tanvir Hossain Dihan, built with Next.js, Tailwind CSS, GSAP and three.js.

## Update the content

All text, projects and links live in `content/`. Edit them with forms at [app.pagescms.org](https://app.pagescms.org), or edit the files directly.

**First time only**

1. Sign in at [app.pagescms.org](https://app.pagescms.org) with GitHub.
2. Install the Pages CMS app on GitHub. Choose **Only select repositories** and pick this one.
3. Open the project and check the branch menu. `main` is the live site.

**Common changes**

| To do this                                          | Open                     |
| --------------------------------------------------- | ------------------------ |
| Write or edit a blog post                           | Blog posts               |
| Add, edit or remove a project                       | Projects                 |
| Change a job or degree                              | Experience and education |
| Change skills                                       | Expertise and skills     |
| Change education, courses, topics or research works | Research profile         |
| Change the front page photo or where its buttons go | Name, contact and links  |
| Change your name, intro, contact text, links or CV  | Name, contact and links  |

- **Thumbnails:** upload a 1280 x 720 picture, or leave it empty and set a headline and colour.
- **Order of projects:** set the position number. 1 comes first.
- **CV:** upload a PDF or change the CV link. The PDF is used if both are set. Anyone can open it.

Saving on `main` commits the change and starts a deploy. It appears once the deploy finishes.

**Add a blog post from a Markdown file**

Put the `.md` file in `content/blog/`. That is all it needs, as long as:

- its first line is a title, such as `# My first post`
- its name starts with the date, such as `2026-12-24-my-first-post.md`

You can put these details at the top of the file instead. All of them are optional:

```yaml
---
title: My first post
date: 2026-12-24
summary: One or two sentences for the list of posts.
topics: [Security, Web]
thumbnail: /uploads/my-first-post.webp
thumbnailAlt: What the picture shows
updated: 2027-01-10 # after a real change
draft: true # keeps the post off the site
---
```

The file name becomes the address, so this post opens at `/blog/my-first-post`. Pictures go in `public/uploads/`, and are written as `![What it shows](/uploads/picture.webp)`.

Thumbnails go in `public/uploads/` and look best at 1280 x 720.

**Search engines**

Titles, descriptions, preview pictures, the sitemap (`/sitemap.xml`) and the RSS feed (`/blog/feed.xml`) are made from the content. Two things are up to you:

1. Set **Site address** in the "Name, contact and links" form to your real domain.
2. After going live, add the site to [Google Search Console](https://search.google.com/search-console) and submit `sitemap.xml`.

Sample posts, drafts and research works marked "Details to be added" stay out of search results.

**If a change does not appear**

Open the **Actions** tab on GitHub. A red run means the build stopped and the old version is still live. The log names the file and field to fix, for example `content/projects/polashi.json: "github" must be a full link that starts with https://`.

## Pages

- `/` is the front page: photo, name and buttons.
- `/portfolio` is the professional portfolio.
- `/research` is the research profile. Each research work has its own page below it.
- `/blog` is the blog. Each post has its own page below it.

## Work on the code

```bash
pnpm install
pnpm dev
```

- `src/lib/content.ts` reads and checks the content files.
- `src/lib/blog.ts` does the same for blog posts.
- `src/lib/seo.ts` holds what search engines and social networks read.
- `.pages.yml` defines the forms. Change both when you add a field.
