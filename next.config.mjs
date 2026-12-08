/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      // Client website previews live as static pages in public/<client>/index.html
      { source: '/sayko', destination: '/sayko/index.html' },
      { source: '/buildright', destination: '/buildright/index.html' },
    ];
  },
};

export default nextConfig;
