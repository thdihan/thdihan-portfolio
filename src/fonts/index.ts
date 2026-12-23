import { Hind_Siliguri, JetBrains_Mono, Sora } from "next/font/google";

export const sora = Sora({
    weight: ["600", "700"],
    subsets: ["latin"],
    variable: "--font-sora",
});

export const jetbrainsMono = JetBrains_Mono({
    weight: ["400", "500", "600"],
    subsets: ["latin"],
    variable: "--font-jetbrains-mono",
});

export const hindSiliguri = Hind_Siliguri({
    weight: ["500", "700"],
    subsets: ["bengali"],
    variable: "--font-hind-siliguri",
});
