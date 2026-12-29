/** @type {import('next').NextConfig} */
// Static export: `npm run build` writes plain HTML/CSS/JS to ./out,
// which is uploaded to public_html on Namecheap Stellar (no Node process needed).
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};
export default nextConfig;
