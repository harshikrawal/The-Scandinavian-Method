import Head from "next/head"
import React, { useEffect } from "react"

import { useProps } from "@/contexts/PropsContext"
import Login from "@/src/views/auth/Login"

const RootPage = () => {
  const { onLogout } = useProps()

  useEffect(() => {
    onLogout()
  }, [])

  return (
    <>
      <Head>
        <title>Logout - The Scandinavian Method</title>
      </Head>
      <Login />
    </>
  )
}

export default RootPage
