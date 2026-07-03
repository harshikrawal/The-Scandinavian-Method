import Head from "next/head"
import React from "react"

import Home from "@/src/views/auth/Home"

const RootPage = () => {
  return (
    <>
      <Head>
        <title>Home - The Scandinavian Method</title>
      </Head>
      <Home />
    </>
  )
}

export default RootPage
