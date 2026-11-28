import constants from 'next/constants.js'

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  reactStrictMode: true,
  trailingSlash: true
}

export default async function configure(phase) {
  const isDev = phase === constants.PHASE_DEVELOPMENT_SERVER
  // The dev server loads this config in a worker. Both build and typegen use
  // the production build phase and need the generated collections on disk.
  if (!process.env.VELITE_STARTED && (isDev || phase === constants.PHASE_PRODUCTION_BUILD)) {
    const { build } = await import('velite')
    await build({ watch: isDev, clean: !isDev })
    process.env.VELITE_STARTED = '1'
  }
  return nextConfig
}
