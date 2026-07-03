import Head from "next/head"
import React from "react"

import NutritionExamples from "@/src/views/dashboard/NutritionExamples"

const RootPage = () => {
  return (
    <>
      <Head>
        <title>Nutrition examples - The Scandinavian Method</title>
      </Head>
      <NutritionExamples />
    </>
  )
}

export default RootPage
