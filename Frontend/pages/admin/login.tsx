import Head from "next/head"
import React from "react"

import AdminLogin from "@/src/views/auth/AdminLogin"

const RootPage = () => {
  return (
    <>
      <Head>
        <title>Admin Login - The Scandinavian Method</title>
      </Head>
      <AdminLogin />
    </>
  )
}

export default RootPage
