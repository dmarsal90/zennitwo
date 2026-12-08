import { describe, expect, it } from 'vitest';
import { contentSecurityPolicy } from './csp';

const directives = (options: { dev: boolean; https: boolean }) =>
  Object.fromEntries(
    contentSecurityPolicy(options)
      .split('; ')
      .map((directive) => [directive.split(' ')[0], directive.split(' ').slice(1)]),
  );

describe('content security policy', () => {
  it('is strict in production: no eval, no plain-http images, no framing or plugins', () => {
    const csp = directives({ dev: false, https: true });
    expect(csp['script-src']).not.toContain("'unsafe-eval'");
    expect(csp['img-src']).not.toContain('http:');
    expect(csp['frame-ancestors']).toEqual(["'none'"]);
    expect(csp['object-src']).toEqual(["'none'"]);
    expect(csp).toHaveProperty('upgrade-insecure-requests');
  });

  it('lets Stripe load its script, its frames and reach its API', () => {
    const csp = directives({ dev: false, https: true });
    expect(csp['script-src']).toContain('https://js.stripe.com');
    expect(csp['frame-src']).toContain('https://hooks.stripe.com');
    expect(csp['connect-src']).toContain('https://api.stripe.com');
  });

  it('keeps a local http setup working and allows eval only for the dev server', () => {
    const local = directives({ dev: false, https: false });
    expect(local['img-src']).toContain('http:');
    expect(local).not.toHaveProperty('upgrade-insecure-requests');
    expect(directives({ dev: true, https: false })['script-src']).toContain("'unsafe-eval'");
  });
});
