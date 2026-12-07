import type { NextConfig } from 'next';

const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  // Set BASE_PATH=/repo-name when publishing to GitHub Pages.
  basePath: process.env.BASE_PATH ?? '',
};

export default config;
