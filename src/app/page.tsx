import FrontPage from "@/components/FrontPage";
import StructuredData from "@/components/seo/StructuredData";
import { site } from "@/lib/content";
import { drawnImage, pageMetadata, profileData, websiteData } from "@/lib/seo";

export const metadata = pageMetadata({
    path: "/",
    title: site.home.title,
    description: site.home.description,
    image: drawnImage("home", `${site.name}, ${site.job}`),
});

export default function Home() {
    return (
        <>
            <StructuredData
                items={[websiteData, profileData("/", site.home.title)]}
            />
            <FrontPage />
        </>
    );
}
