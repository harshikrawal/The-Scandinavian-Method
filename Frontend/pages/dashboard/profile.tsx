import Head from "next/head"
import React from "react"

import Profile from "@/src/views/dashboard/Profile"

const RootPage = () => {
  console.log("this is root page  of profile page for paid")
  return (
    <>
      <Head>
        <title>Profile - The Scandinavian Method</title>
      </Head>
      <Profile />
    </>
  )
}

export default RootPage
