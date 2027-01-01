import { createClient, type SanityClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

const projectId =
  import.meta.env.PUBLIC_SANITY_PROJECT_ID ||
  process.env.PUBLIC_SANITY_PROJECT_ID ||
  'wcm104zj';
const dataset =
  import.meta.env.PUBLIC_SANITY_DATASET ||
  process.env.PUBLIC_SANITY_DATASET ||
  'production';
const apiVersion =
  import.meta.env.PUBLIC_SANITY_API_VERSION ||
  process.env.PUBLIC_SANITY_API_VERSION ||
  '2025-01-01';
const token =
  import.meta.env.SANITY_API_READ_TOKEN ||
  process.env.SANITY_API_READ_TOKEN ||
  undefined;

export function isSanityConfigured(): boolean {
  return Boolean(projectId && projectId !== 'your-project-id' && /^[a-z0-9-]+$/.test(projectId));
}

export const sanityClient: SanityClient | null = isSanityConfigured()
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: false,
      perspective: 'published',
      token,
    })
  : null;

const builder = sanityClient ? imageUrlBuilder(sanityClient) : null;

/**
 * Resolves either a Sanity image object, an external URL, or a local `/...` asset path.
 */
export function resolveImageUrl(source: unknown, fallback = ''): string {
  if (!source) return fallback;
  if (typeof source === 'string') return source;
  if (typeof source === 'object' && source !== null) {
    const obj = source as Record<string, any>;
    if (obj.asset && builder) {
      try {
        return builder.image(obj).auto('format').quality(88).url();
      } catch {
        return fallback;
      }
    }
    if (typeof obj.url === 'string') return obj.url;
  }
  return fallback;
}
