import 'server-only';
import { createApiClient } from '@/lib/api/client';
import { env } from '@/lib/env';
import { createProductsApi } from './products';

export const productsApi = createProductsApi(createApiClient(new URL('/api/', env.NEXT_PUBLIC_API_URL).href));
