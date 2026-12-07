import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  // The self-contained book preview is served as static files from
  // public/football/book. A request to the bare directory (/football/book or
  // /football/book/) is sent to the explicit index.html so that (a) the
  // /football app route does not shadow it with a 404, and (b) the browser URL
  // ends in a real file, which makes the book's relative asset and chapter
  // links (assets/…, site_libs/…, ./NN-*.html) resolve against /football/book/.
  // Sub-paths are served directly as static files.
  async redirects() {
    return [
      {
        source: "/football/book",
        destination: "/football/book/index.html",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
