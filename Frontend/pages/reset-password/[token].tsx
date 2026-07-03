import Head from "next/head"
import React from "react"

import ResetPassword from "@/components/auth/ResetPassword"

const RootPage = () => {
  return (
    <>
      <Head>
        <title>Reset Password - The Scandinavian Method</title>
      </Head>
      <ResetPassword />
    </>
  )
}

export default RootPage
