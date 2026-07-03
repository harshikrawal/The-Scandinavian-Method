import React, { useCallback, useEffect, useState } from "react"
import { toast } from "react-toastify"

import Loader from "../../Loader"

import {
  createExerciseInformation,
  retrieveExerciseInformation,
  updateExerciseInformation
} from "@/api/endPoint/exerciseInformation"
import AdminButton from "@/components/admin/general/AdminButton"
import AdminButtonLoading from "@/components/admin/general/AdminButtonLoading"
import AdminButtonSave from "@/components/admin/general/AdminButtonSave"
import AdminTextEditor from "@/components/admin/general/AdminTextEditor"
import NavAdmin from "@/components/nav/NavAdmin"
import WrapperDashboard from "@/components/wrapper/WrapperDashboard"
import { useProps } from "@/contexts/PropsContext"
import { URL } from "@/libs/constants"
import { LinkInterface } from "@/libs/interfaces"

const AdminExerciseInformation = () => {
  const { token } = useProps()

  const [loading, setLoading] = useState<boolean>(false)
  const [btnLoading, setBtnLoading] = useState<boolean>(false)
  const [information, setInformation] = useState("")
  const [id, setId] = useState("")
  const [isEdit, setIsEdit] = useState(false)

  const [toggles] = useState<LinkInterface[]>([
    { title: "Information", link: URL.ADMIN.EXERCISES.INFORMATION },
    { title: "General", link: URL.ADMIN.EXERCISES.GENERAL },
    { title: "Postural", link: URL.ADMIN.EXERCISES.POSTURAL }
  ])

  useEffect(() => {
    onLoad()
  }, [])

  const onLoad = async () => {
    setLoading(true)
    const result = await retrieveExerciseInformation(token)
    if (result && result.status) {
      setId(result.data?._id || "")
      setInformation(result.data?.information || "")
    }
    setLoading(false)
  }

  const onEditChange = useCallback(() => {
    setIsEdit(!isEdit)
  }, [isEdit])

  const onSave = useCallback(async () => {
    if (!information || information.length <= 11) {
      toast.error("Please add information.")
      return
    }
    setBtnLoading(true)
    const info = { information: information }

    if (id) {
      const result = await updateExerciseInformation(id, info, token)
      if (result && result.status) {
        onEditChange()
        toast.success(result.message)
      }
    } else {
      const result = await createExerciseInformation(info, token)
      if (result && result.status) {
        onEditChange()
        toast.success(result.message)
      }
    }
    setBtnLoading(false)
  }, [information, id])

  return (
    <>
      <NavAdmin cols={toggles.length} title={"Exercises information"} toggles={toggles} />
      <WrapperDashboard>
        {loading ? (
          <Loader />
        ) : (
          <>
            {!information && (
              <div className="flex items-center justify-center text-26">
                No information found
              </div>
            )}
            {isEdit ? (
              <div className="grid w-full grid-cols-1 gap-24">
                <AdminTextEditor handler={setInformation} value={information} />
                <div className="flex w-full justify-start gap-24">
                  {btnLoading ? (
                    <AdminButtonLoading />
                  ) : (
                    <>
                      <AdminButtonSave handler={onSave} />
                      <AdminButton handler={onEditChange} title="Cancel" />
                    </>
                  )}
                </div>
              </div>
            ) : (
              <div className="grid w-full grid-cols-1 gap-24">
                <div
                  className="textEditorHTML"
                  dangerouslySetInnerHTML={{ __html: information }}
                />
                <div className="flex w-full justify-start">
                  <AdminButtonSave
                    handler={onEditChange}
                    title={!information ? "Add" : "Edit"}
                  />
                </div>
              </div>
            )}
          </>
        )}
      </WrapperDashboard>
    </>
  )
}

export default AdminExerciseInformation
