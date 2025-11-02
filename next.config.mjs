/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      "images.unsplash.com",
      "pngimg.com",
      "i.pinimg.com",
      "gallery.yopriceville.com",
      "www.freepnglogos.com", // ✅ add this line
    ],
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
