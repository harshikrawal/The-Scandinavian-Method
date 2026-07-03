import React from "react"

const AdminButtonSave = ({ handler, title, disabled }: { handler: () => void; title?: string; disabled?: boolean }) => {
  return (
    <>
      <button
        className={`tr flex h-48 items-center justify-center rounded-8 bg-blue-dark px-30 text-16 text-white hover:bg-blue ${
          disabled ? "cursor-not-allowed" : "cursor-pointer"
        }`}
        disabled={disabled}
        onClick={handler}
      >
        {title ? title : "Save"}
      </button>
    </>
  )
}

export default AdminButtonSave
