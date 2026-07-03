/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react"
import { MdKeyboardArrowDown } from "react-icons/md"

import Wrapper from "@/components/wrapper/Wrapper"

const AdminDropdownMultieSelect = ({
  value,
  options,
  handler,
  placeholder
}: {
  value: any[]
  options: string[]
  handler: (option: any) => void
  placeholder?: string
}) => {
  const [open, setOpen] = useState<boolean>(false)
  return (
    <>
      <div className="relative flex w-full">
        <button
          className="flex w-full items-center gap-6 rounded-8 border-1 border-grey-light bg-white p-15 focus:border-blue focus:bg-white"
          onClick={() => setOpen((currOpen) => !currOpen)}
        >
          {value ? (
            <div className="min-w-[80px] text-18 font-semibold text-grey-med sm:text-16">
              {value?.map((v) => {
                return <span key={v}>{v.title || v + " "}</span>
              })}
            </div>
          ) : (
            <div className="min-w-[80px] text-18 text-gray-400 sm:text-16">{placeholder}</div>
          )}
          <MdKeyboardArrowDown className="ml-auto text-20 text-blue" />
        </button>
        <Wrapper open={open}>
          <div className="absolute top-full left-0 z-10 min-w-[230px] rounded-8 border-1 border-grey-light bg-white p-6">
            {options?.map((option) => (
              <button
                key={option}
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
    </>
  )
}

export default AdminDropdownMultieSelect
