import Head from "next/head"
import React from "react"

import Report from "@/src/views/onboarding/Report"

const RootPage = () => {
  return (
    <>
      <Head>
        <title>Report - The Scandinavian Method</title>
      </Head>
      <Report />
    </>
  )
}

export default RootPage
