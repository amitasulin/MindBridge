/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Don't set API_URL here - let it use same-origin by default
  // If you need external API, set NEXT_PUBLIC_API_URL in .env file
}

module.exports = nextConfig


