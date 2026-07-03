import Head from "next/head"
import React from "react"

import ExerciseGeneral from "@/src/views/dashboard/ExerciseGeneral"

const RootPage = () => {
  return (
    <>
      <Head>
        <title>General exercises - The Scandinavian Method</title>
      </Head>
      <ExerciseGeneral />
    </>
  )
}

export default RootPage
