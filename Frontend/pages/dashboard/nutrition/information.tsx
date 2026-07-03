import Head from "next/head"
import React from "react"

import NutritionInformation from "@/src/views/dashboard/NutritionInformation"

const RootPage = () => {
  return (
    <>
      <Head>
        <title>Nutrition information - The Scandinavian Method</title>
      </Head>
      <NutritionInformation />
    </>
  )
}

export default RootPage
