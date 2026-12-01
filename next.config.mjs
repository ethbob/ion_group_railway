/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async headers() {
    const cached = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }]
    return [
      { source: "/brand/:path*", headers: cached },
      { source: "/icon.svg", headers: cached },
      { source: "/apple-icon.png", headers: cached },
      { source: "/favicon.ico", headers: cached },
    ]
  },
}

export default nextConfig
