import React, { useEffect, useState } from "react"
import { AiFillEdit } from "react-icons/ai"
import { RiDeleteBinFill } from "react-icons/ri"

import AdminButton from "../admin/general/AdminButton"
import AdminButtonAdd from "../admin/general/AdminButtonAdd"
import AdminButtonSave from "../admin/general/AdminButtonSave"

import Modal from "@/components/modal/Modal"

const ModalRecipe = ({
  open,
  handler,
  list,
  title,
  add,
  onDelete,
  onUpdate
}: {
  open: boolean
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  list: any[]
  title: string
  add: (tag: string) => void
  handler: (value: boolean) => void
  onDelete: (id: string) => void
  onUpdate: (id: string, value: string) => void
}) => {
  const [edit, setEdit] = useState<string>("")
  const [tagValue, setTagValue] = useState<string>()

  useEffect(() => {
    onCancel()
  }, [open])

  const onSave = () => {
    if (tagValue) {
      onUpdate(edit, tagValue)
    }
    onCancel()
  }
  const onCancel = () => {
    setEdit(null)
    setTagValue(null)
  }

  return (
    <>
      <Modal handler={handler} open={open}>
        <div className="grid w-full grid-cols-1 gap-24 py-20 px-30">
          <div className="flex items-center justify-between align-middle">
            <div className="text-24 font-semibold text-grey-dark sm:text-32">{title}</div>
            <div className="text-right">
              <AdminButtonAdd handler={add} placeholder={`Enter ${title}`} title={""} />
            </div>
          </div>
          <div className="grid w-full grid-cols-1 gap-5">
            {list?.length > 0 &&
              list.map((item) => (
                <div
                  key={item?._id}
                  className={`flex justify-between rounded-6 border-1 bg-white p-10 ${
                    edit && edit === item?._id ? "border-blue" : "border-grey-light"
                  }`}
                >
                  {edit !== item?._id ? (
                    <>
                      <div className="w-full text-grey-med">{item?.title}</div>
                      <div className="flex w-[120px] justify-end gap-10">
                        <span onClick={() => setEdit(item?._id)}>
                          <AiFillEdit className="cursor-pointer text-22 text-blue" />
                        </span>
                        <span onClick={() => onDelete(item?._id)}>
                          <RiDeleteBinFill className="cursor-pointer text-22 text-red" />
                        </span>
                      </div>
                    </>
                  ) : (
                    <div className="flex flex-wrap gap-10 md:flex-nowrap">
                      <input
                        className="flex w-full items-center text-16 text-grey-dark"
                        placeholder={`Enter ${title}`}
                        type="text"
                        value={tagValue ? tagValue : item?.title}
                        onChange={(e) => setTagValue(e.target.value)}
                      />
                      <div className="flex gap-10">
                        <AdminButtonSave handler={onSave} />
                        <AdminButton handler={onCancel} title={"cancel"} />
                      </div>
                    </div>
                  )}
                </div>
              ))}
          </div>
        </div>
      </Modal>
    </>
  )
}

export default ModalRecipe
