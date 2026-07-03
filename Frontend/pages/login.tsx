import Head from "next/head"
import React from "react"

import Login from "@/src/views/auth/Login"

const RootPage = () => {
  console.log("In root page of login")
  return (
    <>
      <Head>
        <title>Login - The Scandinavian Method</title>
      </Head>
      <Login />
    </>
  )
}

export default RootPage
