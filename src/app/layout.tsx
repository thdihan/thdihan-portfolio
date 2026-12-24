import type { Metadata } from "next";
import "./globals.css";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { spaceGrotesk, spaceMono } from "@/fonts";
import { site } from "@/lib/content";

export const metadata: Metadata = {
    metadataBase: new URL(site.address),
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="en"
            className={`${spaceGrotesk.variable} ${spaceMono.variable}`}
            suppressHydrationWarning
        >
            <body className="overflow-x-clip bg-ground font-sans text-ink">
                {children}
                <Sonner />
            </body>
        </html>
    );
}
