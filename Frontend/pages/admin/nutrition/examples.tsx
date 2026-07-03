import Head from "next/head"
import React from "react"

import AdminNutritionExamples from "@/src/views/admin/Nutrition/AdminNutritionExamples"

const RootPage = () => {
  return (
    <>
      <Head>
        <title>Admin nutrition examples - The Scandinavian Method</title>
      </Head>
      <AdminNutritionExamples />
    </>
  )
}

export default RootPage
