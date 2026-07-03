import React from "react"

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const AdminImageUpload = ({ handler }: { handler: (value: FileList) => void }) => {
  return (
    <div className="grid w-full grid-cols-1">
      <input
        accept="image/*"
        className="w-full rounded-8 border-1 border-grey-light bg-white p-20 focus:border-blue focus:bg-white"
        name="image"
        placeholder={"Upload Image"}
        type="file"
        multiple
        onChange={(e) => handler(e.target.files)}
      />
    </div>
  )
}

export default AdminImageUpload
