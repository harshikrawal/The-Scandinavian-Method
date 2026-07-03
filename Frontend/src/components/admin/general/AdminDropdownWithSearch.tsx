import React, { useEffect, useState } from "react"
import { MdKeyboardArrowDown } from "react-icons/md"

import AdminInput from "./AdminInput"

import Wrapper from "@/components/wrapper/Wrapper"

const AdminDropdownWithSearch = ({
  value,
  options,
  handler,
  placeholder
}: {
  value: string
  options: string[]
  handler: (option: string) => void
  placeholder?: string
}) => {
  const [open, setOpen] = useState<boolean>(false)
  const [newOptions, setNewOptions] = useState([...options])
  const [search, setSearch] = useState("")

  useEffect(() => {
    search
      ? setNewOptions([...options.filter((i) => new RegExp(search.toLowerCase()).test(i.toLowerCase()))])
      : setNewOptions([...options])
  }, [search])

  return (
    <>
      <div className="relative flex w-full">
        <button
          className="flex w-full items-center gap-6 rounded-8 border-1 border-grey-light bg-white p-15 focus:border-blue focus:bg-white"
          onClick={() => setOpen((currOpen) => !currOpen)}
        >
          {value ? (
            <div className="min-w-[80px] text-left text-18 font-semibold text-grey-med sm:text-16">{value}</div>
          ) : (
            <div className="min-w-[80px] text-18 text-gray-400 sm:text-16">{placeholder}</div>
          )}
          <MdKeyboardArrowDown className="ml-auto text-20 text-blue" />
        </button>
        <Wrapper open={open}>
          <div className="absolute top-full left-0 z-10 min-w-[230px] rounded-8 border-1 border-grey-light bg-white p-6">
            <AdminInput handler={setSearch} placeholder="Enter a question" value={search} />
            <div className="max-h-320 overflow-auto">
              {newOptions.map((option) => (
                <button
                  key={option}
                  className="tr w-full rounded-4 px-12 py-6 text-left text-14 hover:bg-grey-light"
                  dangerouslySetInnerHTML={{ __html: option}}
                  onClick={() => {
                    setOpen((currOpen) => !currOpen)
                    setSearch("")
                    handler(option)
                  }}
                >
                </button>
              ))}
              {newOptions.length === 0 && <div className="p-10">No option found</div>}
            </div>
          </div>
        </Wrapper>
      </div>
    </>
  )
}

export default AdminDropdownWithSearch
