import type { Metadata } from "next";
import type { Post } from "./blog";
import { research, site, type Work } from "./content";
import { shorten } from "./utils";

/*
 * What search engines and social networks read about each page: titles,
 * descriptions, previews, and structured data from schema.org.
 */

/** The full address of a page or file on this site. */
export const absolute = (path: string) => new URL(path, site.address).href;

/** A drawn preview picture. See src/app/social/. */
export const socialImage = (name: string) => `/social/${name}.png`;

/* Search results show about this many characters. */
const descriptionLength = 160;

type PageDetails = {
    path: string;
    title: string;
    description: string;
    /** The picture shown when someone shares the page. */
    image: { url: string; alt: string; width: number; height: number };
    /** Set for blog posts. */
    published?: string;
    updated?: string;
    topics?: string[];
    /** Keeps the page out of search results. */
    hidden?: boolean;
    other?: Metadata["other"];
};

export const drawnImage = (name: string, alt: string) => ({
    url: socialImage(name),
    alt,
    width: 1200,
    height: 630,
});

/** Everything that goes in the head of a page. */
export const pageMetadata = (page: PageDetails): Metadata => {
    const description = shorten(page.description, descriptionLength);
    const shared = {
        title: page.title,
        description,
        url: page.path,
        siteName: site.name,
        locale: "en_US",
        images: [page.image],
    };
    return {
        title: page.title,
        description,
        authors: [{ name: site.name, url: site.address }],
        alternates: {
            canonical: page.path,
            types: { "application/rss+xml": "/blog/feed.xml" },
        },
        robots: page.hidden
            ? { index: false, follow: true }
            : { index: true, follow: true, "max-image-preview": "large" },
        openGraph: page.published
            ? {
                  ...shared,
                  type: "article",
                  publishedTime: page.published,
                  modifiedTime: page.updated ?? page.published,
                  authors: [site.address],
                  tags: page.topics,
              }
            : { ...shared, type: "website" },
        twitter: {
            card: "summary_large_image",
            title: page.title,
            description,
            images: [page.image],
        },
        other: page.other,
    };
};

/** The picture for a shared post: its thumbnail, or a drawn one. */
export const postImage = (post: Post) =>
    post.thumbnail
        ? {
              /* Next.js turns it into a JPEG for sites that cannot read WebP. */
              url: `/_next/image?url=${encodeURIComponent(post.thumbnail)}&w=1200&q=75`,
              alt: post.thumbnailAlt ?? post.title,
              width: 1200,
              height: 675,
          }
        : drawnImage(`blog-${post.slug}`, post.title);

/** Tags that Google Scholar reads. */
export const scholarTags = (work: Work): Metadata["other"] => {
    if (work.pending || !work.authors || !work.year || work.kind === "Project")
        return undefined;
    const paper = work.links.find((link) => link.title === "Paper")?.link;
    return {
        citation_title: work.title,
        citation_author: work.authors.split(",").map((name) => name.trim()),
        citation_publication_date: work.year,
        ...(work.venue &&
            work.kind.endsWith("thesis") && {
                citation_dissertation_institution: work.venue,
            }),
        ...(paper?.endsWith(".pdf") && { citation_pdf_url: paper }),
    };
};

/* ---------- Structured data ---------- */

const personId = absolute("/#person");
const person = { "@id": personId };

export const personData = {
    "@type": "Person",
    "@id": personId,
    name: site.name,
    url: absolute("/"),
    jobTitle: site.job,
    description: site.intro,
    image: site.home.photo && absolute(site.home.photo),
    sameAs: [
        site.links.github,
        site.links.linkedin,
        ...research.profiles.map((profile) => profile.link),
    ],
    alumniOf: research.education
        .filter((entry) => !entry.pending)
        .map((entry) => ({
            "@type": "CollegeOrUniversity",
            name: entry.place.split(",")[0],
        })),
    knowsAbout: [
        research.focus.title,
        ...research.topics.map((topic) => topic.title),
    ],
};

export const websiteData = {
    "@type": "WebSite",
    "@id": absolute("/#website"),
    name: site.name,
    url: absolute("/"),
    inLanguage: "en",
    publisher: person,
};

/** The path to a page, which Google can show in place of its address. */
export const breadcrumbData = (...steps: { name: string; path: string }[]) => ({
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...steps].map(
        (step, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: step.name,
            item: absolute(step.path),
        })
    ),
});

export const profileData = (path: string, title: string) => ({
    "@type": "ProfilePage",
    url: absolute(path),
    name: title,
    mainEntity: personData,
});

export const postData = (post: Post, path: string) => ({
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    url: absolute(path),
    mainEntityOfPage: absolute(path),
    image: absolute(post.thumbnail ?? socialImage(`blog-${post.slug}`)),
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    keywords: post.topics.join(", ") || undefined,
    wordCount: post.words,
    inLanguage: "en",
    author: {
        ...person,
        "@type": "Person",
        name: site.name,
        url: site.address,
    },
    publisher: person,
});

const workTypes: Record<Work["kind"], string> = {
    "Undergrad thesis": "Thesis",
    "Post-grad thesis": "Thesis",
    Paper: "ScholarlyArticle",
    Project: "CreativeWork",
};

export const workData = (work: Work, path: string) => ({
    "@type": workTypes[work.kind],
    name: work.title,
    headline: work.title,
    abstract: work.summary,
    url: absolute(path),
    image: absolute(socialImage(`research-${work.slug}`)),
    datePublished: work.year,
    keywords: work.topics.join(", ") || undefined,
    author: work.authors
        ? work.authors.split(",").map((name) => {
              const author = { "@type": "Person", name: name.trim() };
              return author.name === site.name
                  ? { ...author, ...person }
                  : author;
          })
        : person,
    sourceOrganization: work.venue && {
        "@type": "Organization",
        name: work.venue,
    },
    sameAs: work.links.flatMap((link) => link.link ?? []),
});
