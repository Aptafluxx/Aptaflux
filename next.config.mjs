/** @type {import('next').NextConfig} */

const nextConfig = {
  async redirects() {
    return [
      { source: "/work", destination: "/portfolio", permanent: true },
      { source: "/work/:slug", destination: "/portfolio/:slug", permanent: true },
      {
        source: "/services/conversion-engine",
        destination: "/services/web-development",
        permanent: true,
      },
      {
        source: "/services/digital-platforms",
        destination: "/services/web-application",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;