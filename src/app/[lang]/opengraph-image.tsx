import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { locales } from '@/i18n/config';

// The preview shown when a link without its own photo is shared. Colour: --background in globals.css.
export const alt = 'Sennitwo';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export default function OpenGraphImage() {
  // Synchronous on purpose: an async read would make this image render on every request.
  const wordmark = readFileSync(join(process.cwd(), 'public/brand/sennitwo-wordmark.svg'), 'base64');
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#00aedb',
      }}
    >
      <img src={`data:image/svg+xml;base64,${wordmark}`} width={717} height={420} alt="" />
    </div>,
    size,
  );
}
