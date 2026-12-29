/** @type {import('next').NextConfig} */

const nextConfig = {
  async redirects() {
    return [
      { source: "/work", destination: "/portfolio", permanent: true },
      { source: "/work/:slug", destination: "/portfolio/:slug", permanent: true },
      {
        source: "/services/conversion-engine",
        destination: "/services/website-design",
        permanent: true,
      },
      {
        source: "/services/digital-platforms",
        destination: "/services/mobile-web-apps",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;