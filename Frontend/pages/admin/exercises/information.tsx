import Head from "next/head"
import React from "react"

import AdminExerciseInformation from "@/src/views/admin/exercises/AdminExerciseInformation"

const RootPage = () => {
  return (
    <>
      <Head>
        <title>Admin Exercise information - The Scandinavian Method</title>
      </Head>
      <AdminExerciseInformation />
    </>
  )
}

export default RootPage
