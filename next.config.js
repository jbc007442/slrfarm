/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env:{
    API_URL:process.env.API_URL,
    BASE_URL:process.env.BASE_URL,
    TESTNET:process.env.TESTNET,
    PAGELIMIT:10,
    EARNLIMIT:100,
    TRANSACTIONTYPE:'[{"type":0,"text":"Withdraw"},{"type":1,"text":"Deposit"},{"type":2,"text":"Swap"},{"type":3,"text":"Liquidity"},{"type":4,"text":"Fees"},{"type":5,"text":"TDS"},{"type":6,"text":"Stake farm reward from upline"},{"type":7,"text":"RPL from Upline stake in farm"},{"type":8,"text":"Swap reward from upline"},{"type":9,"text":"Stake Reward"},{"type":10,"text":"Hold VLP reward"},{"type":11,"text":"Hold IFV reward"},{"type":12,"text":"Stake in farm"},{"type":13,"text":"Unstake LP from Farm"},{"type":14,"text":"Unstake LP from farm by downline"},{"type":15,"text":"Remove Liquidity"},{"type":16,"text":"Harvest Reward"}]',

  }
}

module.exports = nextConfig

