const prod = process.env.NODE_ENV === 'production'

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    VIDEO_BG_URL: process.env.VIDEO_BG_URL,
    AMBIENT_URL: process.env.AMBIENT_URL,
    API_URL: process.env.API_URL,
  },
  reactStrictMode: false,
}

const withPWA = require('next-pwa')({
  dest: 'public',
  register: true,
  disable: prod ? false : true,
  skipWaiting: true
})

module.exports = withPWA(nextConfig);