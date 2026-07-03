/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react"

const AdminInput = ({
  title,
  value,
  handler,
  placeholder,
  type
}: {
  title?: string
  value: any
  handler: (value: any) => void
  placeholder?: string
  type?: string
}) => {
  return (
    <>
      <div className="grid w-full grid-cols-1 gap-12">
        {title && <div className="w-full text-16 text-grey-med">{title}</div>}
        <input
          className="h-56 w-full resize-none rounded-8 border-1 border-grey-light bg-white p-20 focus:border-blue focus:bg-white"
          placeholder={placeholder ? placeholder : `Enter a ${title.toLowerCase()}`}
          type={type || "text"}
          value={value || ""}
          onChange={(e) => handler(e.target.value)}
        />
      </div>
    </>
  )
}

export default AdminInput
