import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { hindSiliguri, jetbrainsMono, sora } from "@/fonts";

const geistSans = localFont({
    src: "./fonts/GeistVF.woff",
    variable: "--font-geist-sans",
    weight: "100 900",
});

export const metadata: Metadata = {
    title: "Tanvir Hossain Dihan, software engineer",
    description:
        "Software engineer building full-stack web and mobile apps, and learning cyber security.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="en"
            className={`${geistSans.variable} ${sora.variable} ${jetbrainsMono.variable} ${hindSiliguri.variable}`}
        >
            <body className="overflow-x-clip bg-ground font-sans text-ink">
                {children}
                <Sonner />
            </body>
        </html>
    );
}
