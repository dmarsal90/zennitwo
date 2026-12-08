import type { NextConfig } from 'next';
import { HTML_LIMITED_BOT_UA_RE } from 'next/dist/shared/lib/router/utils/html-bots';
import { contentSecurityPolicy } from './src/lib/csp';

const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: contentSecurityPolicy({
      dev: process.env.NODE_ENV === 'development',
      https: process.env.NEXT_PUBLIC_SITE_URL?.startsWith('https:') ?? false,
    }),
  },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // AI crawlers do not run JavaScript, so they also get the metadata in <head>. Setting this replaces Next's own
  // list, hence the internal import.
  htmlLimitedBots: new RegExp(
    `${HTML_LIMITED_BOT_UA_RE.source}|GPTBot|OAI-SearchBot|ChatGPT-User|ClaudeBot|Claude-SearchBot|Claude-User|Perplexity`,
    'i',
  ),
  // Server Actions default to a 1 MB body; avatar uploads are capped at 2 MB (see domain/avatar.ts).
  experimental: { authInterrupts: true, serverActions: { bodySizeLimit: '3mb' } },
  headers: async () => [{ source: '/:path*', headers: securityHeaders }],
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
