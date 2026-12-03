/** @type {import('next').NextConfig} */
const nextConfig = {
  // The site used to be split across pages; send old links to the matching section.
  async redirects() {
    return [
      { source: "/about", destination: "/#experience", permanent: true },
      { source: "/projects", destination: "/#work", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
    ];
  },
};

export default nextConfig;
