import Head from "next/head"
import React from "react"

import AssessmentPatient from "@/src/views/assessment/AssessmentPatient"

const RootPage = () => {
  return (
    <>
      <Head>
        <title>Assessment - The Scandinavian Method</title>
      </Head>
      <AssessmentPatient />
    </>
  )
}

export default RootPage
