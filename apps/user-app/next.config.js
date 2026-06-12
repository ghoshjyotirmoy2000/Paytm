const nextConfig = {
  transpilePackages: [
    '@repo/db',
    '@repo/store'    // ← add this!
  ],
}
export default nextConfig