import React, { useState } from "react"
import { MdKeyboardArrowRight } from "react-icons/md"

const StressBox = ({
  children,
  title
}: {
  children: JSX.Element[] | JSX.Element
  title: string
}) => {
  const [open, setOpen] = useState(false)

  return (
    <>
      <div className="grid w-full grid-cols-1 gap-20">
        <button
          className="grid h-72 w-full grid-cols-[1fr,auto] items-center gap-20 rounded-8 bg-white px-24 text-left shadow-sm"
          onClick={() => setOpen(!open)}
        >
          <div className="text-16 font-semibold capitalize text-grey-med">
            {title}
          </div>
          <MdKeyboardArrowRight
            className={`text-18 text-blue ${open ? "rotate-90 transform" : ""}`}
          />
        </button>
        {open && (
          <div className="grid w-full grid-cols-1 gap-16">{children}</div>
        )}
      </div>
    </>
  )
}

export default StressBox
