import Head from "next/head"
import React from "react"

import Payment from "@/src/views/onboarding/Payment"

const RootPage = () => {
  return (
    <>
      <Head>
        <title>Payment - The Scandinavian Method</title>
      </Head>
      <Payment />
    </>
  )
}

export default RootPage
