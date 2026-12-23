import { Anton, Space_Mono } from "next/font/google";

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
