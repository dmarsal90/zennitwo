const STRIPE = 'https://js.stripe.com https://*.js.stripe.com';

/**
 * Content-Security-Policy of the storefront. Every API call is server side, so the browser only talks to this site and
 * to Stripe (https://docs.stripe.com/security/guide).
 */
export function contentSecurityPolicy({ dev, https }: { dev: boolean; https: boolean }): string {
  return [
    "default-src 'self'",
    // shortcut: inline scripts allowed, because nonces would render every page per request and lose the static shell;
    // move to nonces or hashes if the site ever renders user or CMS HTML.
    `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ''} ${STRIPE}`,
    "style-src 'self' 'unsafe-inline'",
    // Product photos come from the API's storage or a CDN; only a local setup serves them over http.
    `img-src 'self' data: blob: https:${https ? '' : ' http:'}`,
    "font-src 'self'",
    "media-src 'self'",
    "connect-src 'self' https://api.stripe.com",
    `frame-src ${STRIPE} https://hooks.stripe.com`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(https ? ['upgrade-insecure-requests'] : []),
  ].join('; ');
}
