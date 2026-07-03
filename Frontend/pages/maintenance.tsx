import Head from "next/head"
import React from "react"

import Maintenance from "@/src/views/auth/Maintenance"

const RootPage = () => {
  return (
    <>
      <Head>
        <title>Maintenance - The Scandinavian Method</title>
      </Head>
      <Maintenance />
    </>
  )
}

export default RootPage
