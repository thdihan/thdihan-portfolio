import type { Metadata } from "next";
import "./globals.css";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { spaceMono } from "@/fonts";

export const metadata: Metadata = {
    title: "Tanvir Hossain Dihan, software engineer",
    description:
        "Software engineer building full-stack web and mobile products, with a growing focus on security.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={spaceMono.variable}>
            <body className="overflow-x-clip bg-ground font-sans text-ink">
                {children}
                <Sonner />
            </body>
        </html>
    );
}
