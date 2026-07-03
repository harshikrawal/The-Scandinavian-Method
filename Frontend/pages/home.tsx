import Head from "next/head"
// import { useRouter } from "next/router"
import React from "react"
import { useCookies } from "react-cookie"

// import { URL } from "@/libs/constants"
import Home from "@/src/views/auth/Home"

const RootPage = () => {
  const [cookies] = useCookies(["token", "user"])
  console.log("THis is index of home page")
  console.log("THis is index of home page cookies", cookies)

  return (
    <>
      <Head>
        <title>Home - The Scandinavian Method</title>
      </Head>
      <Home />
    </>
  )
}

export default RootPage
