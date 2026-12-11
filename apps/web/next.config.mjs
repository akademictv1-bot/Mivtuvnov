
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/** @type {import('next').NextConfig} */
const projectRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../..'
);

const nextConfig = {
  turbopack: {
    root: projectRoot,
  },
  transpilePackages: ['@mivtuvnov/shared'],
  reactStrictMode: true,
};

export default nextConfig;
