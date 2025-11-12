/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
    domains: ['bytemasks-bucket-repo.s3.us-east-1.amazonaws.com','hub.bytemasks.com'],
  },
};

export default nextConfig;
