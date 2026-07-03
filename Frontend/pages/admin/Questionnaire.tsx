import Head from "next/head"
import React from "react"

import AdminQuestionnaire from "@/src/views/admin/AdminQuestionnaire"

const RootPage = () => {
  return (
    <>
      <Head>
        <title>Admin Questionnaire - The Scandinavian Method</title>
      </Head>
      <AdminQuestionnaire />
    </>
  )
}

export default RootPage
