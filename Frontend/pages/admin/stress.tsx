import Head from "next/head"
import React from "react"

import AdminStress from "@/src/views/admin/exercises/stress/AdminStress"

const RootPage = () => {
  return (
    <>
      <Head>
        <title>Admin stress - The Scandinavian Method</title>
      </Head>
      <AdminStress />
    </>
  )
}

export default RootPage
