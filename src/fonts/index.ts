import { Anton, Space_Grotesk, Space_Mono } from "next/font/google";

/* For reading: paragraphs, lists, card titles and labels. */
export const spaceGrotesk = Space_Grotesk({
    subsets: ["latin"],
    variable: "--font-space-grotesk",
});

/* For names, main headings, menus, main buttons and code. */
export const spaceMono = Space_Mono({
    weight: ["400", "700"],
    subsets: ["latin"],
    variable: "--font-space-mono",
});

/* Only for drawn thumbnails, so it loads when one is on the page. */
export const anton = Anton({
    weight: "400",
    subsets: ["latin"],
    preload: false,
});
