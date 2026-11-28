/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Cache Components es el modelo de Next.js 16. Vercel lo despliega sin configuración extra.
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    // Evita que Next tome el package-lock.json de la carpeta del usuario.
    root: __dirname,
  },
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

module.exports = nextConfig;
