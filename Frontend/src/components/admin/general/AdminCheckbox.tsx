import React from "react"

const AdminCheckbox = ({
  title,
  value,
  handler
}: {
  title: string
  value: boolean
  handler: (value: boolean) => void
}) => {
  return (
    <>
      <input
        checked={value}
        className="w-20 border-grey-light bg-white checked:bg-blue focus:border-blue focus:bg-white"
        type="checkbox"
        onChange={() => handler(!value)}
      />
      <div className="text-16 text-grey-med">{title}</div>
    </>
  )
}

export default AdminCheckbox
