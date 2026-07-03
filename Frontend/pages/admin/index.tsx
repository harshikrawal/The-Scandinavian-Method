import Head from "next/head"
import React from "react"

import AdminDashboard from "@/src/views/admin/AdminDashboard"

const RootPage = () => {
  return (
    <>
      <Head>
        <title>Admin statistics - The Scandinavian Method</title>
      </Head>
      <AdminDashboard />
    </>
  )
}

export default RootPage
