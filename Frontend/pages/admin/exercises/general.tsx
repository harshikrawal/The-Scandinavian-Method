import Head from "next/head"
import React from "react"

import AdminExerciseGeneral from "@/src/views/admin/exercises/general/AdminExerciseGeneral"

const RootPage = () => {
  return (
    <>
      <Head>
        <title>Admin general exercises - The Scandinavian Method</title>
      </Head>
      <AdminExerciseGeneral />
    </>
  )
}

export default RootPage
