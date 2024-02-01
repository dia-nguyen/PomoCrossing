const prod = process.env.NODE_ENV === 'production'

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    AMBIENT_URL: process.env.AMBIENT_URL,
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