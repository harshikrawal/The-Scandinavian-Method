import Head from "next/head"
import React from "react"

import Dashboard from "@/src/views/dashboard/Dashboard"

const RootPage = () => {
  return (
    <>
      <Head>
        <title>Dashboard - The Scandinavian Method</title>
      </Head>
      <Dashboard />
    </>
  )
}

export default RootPage
