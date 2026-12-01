import type { NextConfig } from 'next';
const config: NextConfig = { poweredByHeader: false, devIndicators: false, ...(process.env.SETIA_STATIC_EXPORT === '1' ? { output: 'export' as const, trailingSlash: true } : {}), ...(process.env.SETIA_GITHUB_PAGES === '1' ? { basePath: '/setia-makeup-demo' } : {}) };
export default config;
