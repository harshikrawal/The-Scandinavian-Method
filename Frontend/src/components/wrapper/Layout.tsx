import React from "react"

import OverlayMaintenance from "@/components/overlay/OverlayMaintenance"
// import { Middleware } from "@/components/wrapper/Middleware"
import { ENVIRONMENT } from "@/libs/constants"

const Layout = ({ children }: { children: React.ReactNode }) => {
  if (ENVIRONMENT === "production") {
    return (
      <>
        <OverlayMaintenance />
      </>
    )
  }

  return (
    <>
      {/* <Middleware> */}
      <div className="min-h-[100vh] w-full min-w-[320px]">
        <div className="fixed top-0 left-0 h-screen w-full bg-grey"></div>
        <div className="relative min-h-[100vh] w-full">{children}</div>
      </div>
      {/* </Middleware> */}
    </>
  )
}

export default Layout
