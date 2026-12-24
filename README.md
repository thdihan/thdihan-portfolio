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
| Add, edit or remove a project                       | Projects                 |
| Change a job or degree                              | Experience and education |
| Change skills                                       | Expertise and skills     |
| Change education, courses, topics or research works | Research profile         |
| Change the front page photo or where its buttons go | Name, contact and links  |
| Change your name, intro, contact text, links or CV  | Name, contact and links  |

- **Thumbnails:** upload a 1280 x 720 picture, or leave it empty and set a headline and colour.
- **Blog:** this button says "Soon" until you add its address.
- **Order of projects:** set the position number. 1 comes first.
- **CV:** upload a PDF or change the CV link. The PDF is used if both are set. Anyone can open it.

Saving on `main` commits the change and starts a deploy. It appears once the deploy finishes.

**If a change does not appear**

Open the **Actions** tab on GitHub. A red run means the build stopped and the old version is still live. The log names the file and field to fix, for example `content/projects/polashi.json: "github" must be a full link that starts with https://`.

## Pages

- `/` is the front page: photo, name and buttons.
- `/portfolio` is the professional portfolio.
- `/research` is the research profile. Each research work has its own page below it.

## Work on the code

```bash
pnpm install
pnpm dev
```

- `src/lib/content.ts` reads and checks the content files.
- `.pages.yml` defines the forms. Change both when you add a field.
