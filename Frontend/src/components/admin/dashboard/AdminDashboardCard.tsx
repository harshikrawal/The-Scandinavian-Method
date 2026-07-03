import React, { useState } from "react"
import { MdKeyboardArrowDown } from "react-icons/md"

import { OptionInterface } from "@/libs/interfaces"

const AdminDashboardCard = ({
  text,
  title,
  options,
  value,
  handler
}: {
  text: string
  title: string | number
  options?: OptionInterface[]
  value?: OptionInterface
  handler?: (e: OptionInterface) => void
}) => {
  const [open, setOpen] = useState(false)

  return (
    <>
      <div className="grid w-full grid-cols-1 gap-12 rounded-8 border-1 border-grey-light bg-white p-24">
        <div className="flex w-full items-center justify-between">
          <div className="w-full text-18 font-medium text-grey-med">{text}</div>
          {options ? (
            <div className="relative w-[220px]">
              <button className="flex w-full items-center justify-end gap-10" onClick={() => setOpen(!open)}>
                <div className="text-16 text-grey-dark">{value ? value.label : "This month"}</div>
                <MdKeyboardArrowDown className={`tr transform text-20 text-grey-med ${open ? "rotate-180" : ""}`} />
              </button>
              {open && handler ? (
                <div className="absolute right-0 -top-20 w-[180px] overflow-hidden rounded-12 bg-white">
                  {options.map((option) => (
                    <button
                      key={option.value}
                      className="tr h-32 w-full px-16 text-left text-16 text-grey-dark hover:bg-grey-light xl:h-40"
                      onClick={() => {
                        handler(option)
                        setOpen(false)
                      }}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              ) : (
                ""
              )}
            </div>
          ) : (
            ""
          )}
        </div>
        <div className="w-full text-36 font-bold leading-[110%] text-blue-dark sm:text-40">{title}</div>
      </div>
    </>
  )
}

export default AdminDashboardCard
