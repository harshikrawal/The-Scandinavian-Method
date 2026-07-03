import Head from "next/head"
import React from "react"

import AdminExercisePosture from "@/src/views/admin/exercises/posture/AdminExercisePosture"

const RootPage = () => {
  return (
    <>
      <Head>
        <title>Admin postural exercises - The Scandinavian Method</title>
      </Head>
      <AdminExercisePosture />
    </>
  )
}

export default RootPage
