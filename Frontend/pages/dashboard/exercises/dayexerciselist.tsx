import Head from "next/head"
import React from "react"

import ExerciseGeneralAndPosture from "@/src/views/dashboard/ExerciseGeneralAndPosture"

const RootPage = () => {
  return (
    <>
      <Head>
        <title>General And Postural exercises - The Scandinavian Method</title>
      </Head>
      <ExerciseGeneralAndPosture/>
    </>
  )
}

export default RootPage
