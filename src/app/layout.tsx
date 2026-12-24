import type { Metadata } from "next";
import "./globals.css";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { spaceMono } from "@/fonts";
import { site } from "@/lib/content";

export const metadata: Metadata = {
    title: site.name,
    description: site.home.description,
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={spaceMono.variable} suppressHydrationWarning>
            <body className="overflow-x-clip bg-ground font-sans text-ink">
                {children}
                <Sonner />
            </body>
        </html>
    );
}
