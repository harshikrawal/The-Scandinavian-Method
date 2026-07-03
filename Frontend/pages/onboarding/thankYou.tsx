import Head from "next/head"
import React from "react"

import ThankYou from "@/src/views/onboarding/ThankYou"

const RootPage = () => {
  return (
    <>
      <Head>
        <title>Onboarding Thank You - The Scandinavian Method</title>
      </Head>
      <ThankYou />
    </>
  )
}

export default RootPage
