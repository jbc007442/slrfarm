/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env:{
    API_URL:process.env.API_URL,
    BASE_URL:process.env.BASE_URL,
    TESTNET:process.env.TESTNET,
    PAGELIMIT:10,
    TRANSACTIONTYPE:'[{"type":0,"text":"Withdraw"},{"type":1,"text":"Deposit"},{"type":2,"text":"Swap"},{"type":3,"text":"Liquidity"},{"type":4,"text":"Fees"},{"type":5,"text":"TDS"}]',

  }
}

module.exports = nextConfig
