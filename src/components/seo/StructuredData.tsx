/** Describes a page to search engines, in the schema.org vocabulary. */
const StructuredData = ({ items }: { items: object[] }) => (
    <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
            __html: JSON.stringify({
                "@context": "https://schema.org",
                "@graph": items,
                /* Stops text in a post from closing the script early. */
            }).replace(/</g, "\\u003c"),
        }}
    />
);

export default StructuredData;
