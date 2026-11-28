/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  images: {
    domains: ['picsum.photos', 'apkpure.com', 'urrashi.vercel.app', 'celebrateyourbirthday.vercel.app', 'postimg.cc', 'imgur.com', 'fastly.picsum.photos'],
  },
}

module.exports = nextConfig