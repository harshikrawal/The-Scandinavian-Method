import React from "react"

const WrapperSideBar = ({ children, side, title }: { children: JSX.Element; side: JSX.Element; title: string }) => {
  return (
    <>
      <div className="grid w-full grid-cols-1 items-start lg:h-full lg:grid-cols-[280px,1fr]">
        <div className="w-full border-r-1 border-grey-light bg-white p-20 sm:p-24 md:p-30 lg:h-full lg:overflow-scroll">
          <div className="grid w-full grid-cols-1 gap-20">
            <div className="w-full text-24 font-bold text-grey-dark sm:text-28">{title}</div>
            {side}
          </div>
        </div>
        <div className="w-full p-20 sm:p-24 md:p-30 lg:h-full lg:overflow-scroll">{children}</div>
      </div>
    </>
  )
}

export default WrapperSideBar
