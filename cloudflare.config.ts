import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'lovely-hara',
    compatibilityDate: '2026-08-04',
    compatibilityFlags: ['nodejs_compat', 'global_fetch_strictly_public'],
    entrypoint: '@astrojs/cloudflare/entrypoints/server',
    domains: ['styleli.sh', 'www.styleli.sh'],
    observability: {
      enabled: true,
    },
  },
});
