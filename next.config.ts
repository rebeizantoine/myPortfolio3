import type { NextConfig } from 'next';

/** GitHub Pages can only serve files. That build leaves out the API, which runs on Vercel. */
const forGitHubPages = process.env.GITHUB_PAGES === 'true';

const nextConfig: NextConfig = {
  trailingSlash: true,
  // Files ending in `.server.ts` are routes only where there is a server to run them.
  pageExtensions: forGitHubPages ? ['tsx', 'ts'] : ['server.ts', 'tsx', 'ts'],
  ...(forGitHubPages && { output: 'export', images: { unoptimized: true } }),
};

export default nextConfig;
