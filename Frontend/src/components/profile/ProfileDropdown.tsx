import React, { useState } from "react"
import { MdKeyboardArrowDown } from "react-icons/md"

import Wrapper from "@/components/wrapper/Wrapper"

const ProfileDropdown = ({
  value,
  options,
  handler
}: {
  value: string
  options: string[]
  handler: (option: string) => void
}) => {
  const [open, setOpen] = useState<boolean>(false)

  return (
    <>
      <div className="flex w-full justify-end">
        <div className="relative">
          <button className="flex items-center gap-6" onClick={() => setOpen((currOpen) => !currOpen)}>
            <div className="text-18 font-semibold text-grey-dark sm:text-20">{value}</div>
            <MdKeyboardArrowDown className="text-20 text-grey-light" />
          </button>
          <Wrapper open={open}>
            <div className="absolute top-40 right-0 z-10 w-[230px] rounded-8 border-1 border-grey-light bg-white p-6">
              {options.map((option, key) => (
                <button
                  key={key}
                  className="tr w-full rounded-4 px-12 py-6 text-left text-14 hover:bg-grey-light"
                  onClick={() => {
                    setOpen((currOpen) => !currOpen)
                    handler(option)
                  }}
                >
                  {option}
                </button>
              ))}
            </div>
          </Wrapper>
        </div>
      </div>
    </>
  )
}

export default ProfileDropdown
