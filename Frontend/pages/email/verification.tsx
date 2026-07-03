import Head from "next/head"
import React from "react"

import EmailVerification from "@/src/views/auth/EmailVerification"

const RootPage = () => {
  return (
    <>
      <Head>
        <title>Email verification - The Scandinavian Method</title>
      </Head>
      <EmailVerification />
    </>
  )
}

export default RootPage
