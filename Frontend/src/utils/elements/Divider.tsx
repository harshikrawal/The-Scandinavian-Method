import React from "react"

const Divider = () => {
  return (
    <div className="relative flex w-full justify-center">
      <div className="absolute top-[50%] flex w-full translate-y-[-50%] transform items-center border-t-1 border-grey-med"></div>
      <div className="relative bg-white px-10 text-14 text-grey-dark">or</div>
    </div>
  )
}

export default Divider
