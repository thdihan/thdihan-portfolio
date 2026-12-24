import { Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import PaperLayout from "@/components/paper/PaperLayout";

/* Easier to read at length than Space Mono, and drawn from it. */
const spaceGrotesk = Space_Grotesk({
    subsets: ["latin"],
    variable: "--font-reading",
});

export default function BlogLayout({
    children,
}: Readonly<{ children: ReactNode }>) {
    return (
        <PaperLayout>
            <div className={spaceGrotesk.variable}>{children}</div>
        </PaperLayout>
    );
}
