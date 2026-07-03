import Head from "next/head"
import React from "react"

import ExerciseInformation from "@/src/views/dashboard/ExerciseInformation"

const Information = () => {
  return (
    <>
      <Head>
        <title>Exercise information - The Scandinavian Method</title>
      </Head>
      <ExerciseInformation />
    </>
  )
}

export default Information
