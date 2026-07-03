import Head from "next/head"
import React from "react"

import Register from "@/src/views/auth/Register"

const RootPage = () => {
  return (
    <>
      <Head>
        <title>Register - The Scandinavian Method</title>
      </Head>
      <Register />
    </>
  )
}

export default RootPage
