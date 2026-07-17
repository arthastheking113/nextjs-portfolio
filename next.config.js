/** @type {import('next').NextConfig} */
const nextConfig = {
  i18n: {
    locales: ["en"],
    defaultLocale: "en",
  },
  reactStrictMode: true,
  output: "standalone",
  images: {
    // Allow serving local SVG logos (skills icons: ios, docker, trpc, playwright)
    // through next/image. Safe here because every SVG is a first-party static
    // asset; the CSP sandbox + attachment disposition prevent script execution.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
}

module.exports = nextConfig
