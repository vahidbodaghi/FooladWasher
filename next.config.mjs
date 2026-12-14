
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",

  basePath: "/FooladWashe",
  assetPrefix: "/FooladWashe/",

  images: {
    unoptimized: true,
  },

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
