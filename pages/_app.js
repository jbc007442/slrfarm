import Layout from "@/components/landing/Layout"

export default function App({ Component, pageProps }) {
  return <Layout><Component {...pageProps} /></Layout>
}
