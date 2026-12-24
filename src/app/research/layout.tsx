import { Source_Sans_3, STIX_Two_Text } from "next/font/google";

const stix = STIX_Two_Text({ subsets: ["latin"], variable: "--font-stix" });
const sourceSans = Source_Sans_3({
    subsets: ["latin"],
    variable: "--font-source-sans",
});

/** A light, print-friendly look, unlike the dark pages. */
export default function ResearchLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return (
        <div className={`paper ${stix.variable} ${sourceSans.variable}`}>
            {children}
        </div>
    );
}
