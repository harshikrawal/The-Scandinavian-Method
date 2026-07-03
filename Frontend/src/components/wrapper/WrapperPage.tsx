import React from "react"

const WrapperPage = ({ children, nopad }: { children: JSX.Element; nopad?: boolean }) => {
  return (
    <>
      <div className={`flex min-h-[100vh] w-full justify-center sm:px-40 xl:px-60 ${nopad ? "" : "px-20"}`}>
        <div className={`min-h-[100vh] w-full max-w-screen-lg sm:py-40 xl:py-60 ${nopad ? "" : "py-20"}`}>
          {children}
        </div>
      </div>
    </>
  )
}

export default WrapperPage
