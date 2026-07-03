import Head from "next/head"
import React from "react"

import Stress from "@/src/views/dashboard/Stress"

const RootPage = () => {
  return (
    <>
      <Head>
        <title>Stress - The Scandinavian Method</title>
      </Head>
      <Stress />
    </>
  )
}

export default RootPage
