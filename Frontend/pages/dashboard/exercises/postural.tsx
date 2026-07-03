import Head from "next/head"
import React from "react"

import ExercisePosture from "@/src/views/dashboard/ExercisePosture"

const RootPage = () => {
  return (
    <>
      <Head>
        <title>Postural exercises - The Scandinavian Method</title>
      </Head>
      <ExercisePosture />
    </>
  )
}

export default RootPage
