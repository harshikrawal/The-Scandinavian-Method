import Head from "next/head"
import React from "react"

import AdminNutritionInformation from "@/src/views/admin/Nutrition/AdminNutritionInformation"

const RootPage = () => {
  return (
    <>
      <Head>
        <title>Admin nutrition information - The Scandinavian Method</title>
      </Head>
      <AdminNutritionInformation />
    </>
  )
}

export default RootPage
