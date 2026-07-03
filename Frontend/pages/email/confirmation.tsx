import Head from "next/head"
import React from "react"

import EmailConfirmation from "@/src/views/auth/EmailConfirmation"

const RootPage = () => {
  return (
    <>
      <Head>
        <title>Email confirmation - The Scandinavian Method</title>
      </Head>
      <EmailConfirmation />
    </>
  )
}

export default RootPage
