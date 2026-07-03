module.exports = {
  images: {
    domains: ["purecatamphetamine.github.io", "frisktliv-staging.s3.amazonaws.com"]
  },
  reactStrictMode: false,
  swcMinify: true,
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use: ["@svgr/webpack"]
    })

    return config
  }
}
