/** @type {import('next').NextConfig} */
const nextConfig = {
    /* The deploy builds in a second folder, so a failed build never touches
       the running site. */
    distDir: process.env.NEXT_DIST_DIR || ".next",
};

export default nextConfig;
