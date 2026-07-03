import React from "react"

const WrapperDashboard = ({ children, side }: { children: JSX.Element; side?: boolean }) => {
  return (
    <>
      <div className={`mb-150 w-full xl:pb-0 xl:pl-[300px] xl:pt-100 ${side ? "h-screen" : ""}`}>
        <div className={`w-full ${side ? "h-full" : "p-20 sm:p-24"}`}>{children}</div>
      </div>
    </>
  )
}

export default WrapperDashboard
