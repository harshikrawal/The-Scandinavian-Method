import Head from "next/head"
import React from "react"

import ForgotPassword from "@/src/views/auth/ForgotPassword"

const RootPage = () => {
  return (
    <>
      <Head>
        <title>Forgot Password - The Scandinavian Method</title>
      </Head>
      <ForgotPassword />
    </>
  )
}

export default RootPage
