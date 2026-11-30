import type { NextConfig } from 'next';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH !== undefined
  ? process.env.NEXT_PUBLIC_BASE_PATH
  : '/us/tanf-calculator';

const PUBLIC_URL = 'https://www.policyengine.org/us/tanf-calculator';
const directVisit = [
  { type: 'header' as const, key: 'x-forwarded-host', value: 'tanf-calculator\\.vercel\\.app' },
];

const nextConfig: NextConfig = {
  ...(basePath ? { basePath } : {}),
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  async redirects() {
    return [
      // Match the host root outside the base path.
      { source: '/', basePath: false, has: directVisit, destination: PUBLIC_URL, permanent: true },
      // Match the bare base path before the wildcard to avoid a trailing slash.
      { source: '/', has: directVisit, destination: PUBLIC_URL, permanent: true },
      { source: '/:path*', has: directVisit, destination: `${PUBLIC_URL}/:path*`, permanent: true },
    ];
  },
  // react-simple-maps and recharts ship CJS interop and rely on browser
  // globals; transpiling them avoids ESM/CJS mismatch errors in the build.
  transpilePackages: ['react-simple-maps', 'recharts'],
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
