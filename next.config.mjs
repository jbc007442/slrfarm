/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  env:{
    BASE_URL:process.env.BASE_URL
  }
};

export default nextConfig;
