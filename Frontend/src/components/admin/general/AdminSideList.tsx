/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react"
import { RiDeleteBin6Line } from "react-icons/ri"

const AdminSideList = ({
  list,
  selected,
  handler,
  onDelete
}: {
  list: any[]
  selected?: any
  handler: (value: string) => void
  onDelete: (value: string) => void
}) => {
  return (
    <>
      <div className="grid w-full grid-cols-1 gap-12">
        {list?.map((item) => (
          <div key={item.title ? item.title : item.categoryName}>
            <button
              className={`tr flex h-38 w-full cursor-default items-center justify-between rounded-4 border-1 border-grey-light px-12 text-left text-16 font-semibold ${
                selected && selected === item ? "bg-grey-light/40 text-blue" : "text-grey-dark hover:text-blue"
              }`}
            >
              <span className="cursor-pointer" onClick={() => handler(item.title ? item.title : item.categoryName)}>
                {item.title ? item.title : item.categoryName}
              </span>
              <span onClick={() => onDelete(item._id)}>
                <RiDeleteBin6Line className="cursor-pointer text-red" />
              </span>
            </button>
          </div>
        ))}
      </div>
    </>
  )
}

export default AdminSideList
