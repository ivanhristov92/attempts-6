/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  reactStrictMode: false,
  trailingSlash: true,
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_WORDPRESS_API_GET_POST_URL: process.env.NEXT_PUBLIC_WORDPRESS_API_GET_POST_URL,
    NEXT_PUBLIC_WORDPRESS_API_GET_CATEGORIES_URL: process.env.NEXT_PUBLIC_WORDPRESS_API_GET_CATEGORIES_URL,
    NEXT_PUBLIC_WORDPRESS_API_GET_USERS_URL: process.env.NEXT_PUBLIC_WORDPRESS_API_GET_USERS_URL,
  },
};
export default nextConfig;
