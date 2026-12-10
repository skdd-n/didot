import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    allowedDevOrigins: ['100.98.113.171'],
    experimental: {
        agentFeedback: true,
    },
    output: 'standalone',
    cacheComponents: true,
    partialPrefetching: true,
    turbopack: {
        rules: {
            '*.css': {
                loaders: ['@tailwindcss/turbopack'],
                as: '*.css',
            },
        },
    },
};

export default nextConfig;
