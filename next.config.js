/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    S3_URL: process.env.S3_URL
  },
  reactStrictMode: false,
}

const withPWA = require('next-pwa')({
  dest: 'public'
})

module.exports = withPWA(nextConfig);
