import Head from "next/head"
import React from "react"

import EmailLogin from "@/src/views/auth/EmailLogin"

const RootPage = () => {
  return (
    <>
      <Head>
        <title>Login Email - The Scandinavian Method</title>
      </Head>
      <EmailLogin />
    </>
  )
}

export default RootPage
