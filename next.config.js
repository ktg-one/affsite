/** @type {import('next').NextConfig} */
const nextConfig = {
  compiler: {
    styledComponents: true,
  },
  outputFileTracingRoot: require('path').join(__dirname),
};

module.exports = nextConfig;
