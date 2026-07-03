import React, { useState } from "react"
import { MdAdd } from "react-icons/md"

import ModalAdd from "@/components/modal/ModalAdd"
import Wrapper from "@/components/wrapper/Wrapper"

const AdminButtonAdd = ({
  title,
  placeholder,
  handler
}: {
  title: string
  placeholder: string
  handler: (value: string) => void
}) => {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button className="grid w-full grid-cols-[auto,1fr] items-center gap-8" onClick={() => setOpen(!open)}>
        <MdAdd className="text-24 text-blue" />
        <div className="w-full text-left text-16 font-medium text-blue">{title}</div>
      </button>
      <Wrapper open={open}>
        <ModalAdd handler={setOpen} handlerAdd={handler} open={open} placeholder={placeholder} title={title} />
      </Wrapper>
    </>
  )
}

export default AdminButtonAdd
