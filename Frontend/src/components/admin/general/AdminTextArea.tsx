import React from "react"

const AdminTextArea = ({
  title,
  value,
  handler,
  placeholder
}: {
  title: string
  value: string
  handler: (value: string) => void
  placeholder?: string
}) => {
  return (
    <>
      <div className="grid w-full grid-cols-1 gap-12">
        <div className="w-full text-16 text-grey-med">{title}</div>
        <textarea
          className="h-[70px] w-full resize-y rounded-8 border-1 border-grey-light bg-white p-20 focus:border-blue focus:bg-white"
          placeholder={placeholder ? placeholder : `Enter a ${title.toLowerCase()}`}
          value={value}
          onChange={(e) => handler(e.target.value)}
        ></textarea>
      </div>
    </>
  )
}

export default AdminTextArea
