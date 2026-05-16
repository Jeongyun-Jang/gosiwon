const isProd = process.env.NODE_ENV === 'production'

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    domains: ['localhost'],
    unoptimized: true
  },
  // Dev-only: redirect root `/` to `/ko` so `pnpm dev` doesn't 404.
  // Static export ignores this and uses public/index.html for the root redirect.
  ...(isProd
    ? {}
    : {
        async redirects() {
          return [{ source: '/', destination: '/ko', permanent: false }]
        },
      }),
}

module.exports = nextConfig

