// @ts-check
 
/** @type {import('next').NextConfig} */
const nextConfig = {
   images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'tse2.mm.bing.net',
        pathname: '/th/id/**',
      },
    ],
  },
}
 
module.exports = nextConfig