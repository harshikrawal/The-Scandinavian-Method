import React, { useState } from "react"
import { toast } from "react-toastify"

import Modal from "@/components/modal/Modal"

const ModalAdd = ({
  open,
  handler,
  title,
  placeholder,
  handlerAdd
}: {
  open: boolean
  handler: (value: boolean) => void
  title: string
  placeholder: string
  handlerAdd: (value: string) => void
}) => {
  const [name, setName] = useState("")

  const onSubmit = () => {
    if (name) {
      handlerAdd(name)
      handler(false)
    } else {
      toast.error("Please enter a name")
    }
  }

  return (
    <>
      <Modal handler={handler} open={open}>
        <div className="grid w-full grid-cols-1 gap-24 p-20 sm:p-30">
          <div className="w-full text-24 font-semibold text-grey-dark sm:text-32">{title}</div>
          <div className="grid w-full grid-cols-[1fr,auto] items-center gap-16">
            <input
              className="flex h-56 w-full items-center rounded-8 border-1 border-grey-light px-16 text-16 text-grey-dark"
              placeholder={placeholder}
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <button
              className="flex h-56 items-center justify-center rounded-8 bg-blue px-24 text-white sm:px-32"
              onClick={onSubmit}
            >
              Add
            </button>
          </div>
        </div>
      </Modal>
    </>
  )
}

export default ModalAdd
