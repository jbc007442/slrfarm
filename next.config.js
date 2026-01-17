/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    BASE_URL: process.env.BASE_URL,
    API_URL: process.env.API_URL,
    BASE_URL: process.env.BASE_URL,
    MODE_TYPE: process.env.MODE_TYPE,
    EXPURL: process.env.EXPURL,
    MOTHER_WALLET: process.env.MOTHER_WALLET,
    SITESTARTDATE: process.env.SITESTARTDATE,
    MIGRATEIFV: process.env.MIGRATEIFV,
    SITE_KEY: process.env.SITE_KEY,
    DOMAIN_NAME: process.env.DOMAIN_NAME

  }
};

export default nextConfig;
