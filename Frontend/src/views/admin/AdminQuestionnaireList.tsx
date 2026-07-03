import React from "react"
import { AiFillEdit } from "react-icons/ai"
import { RiDeleteBinFill } from "react-icons/ri"
import { toast } from "react-toastify"

import { deleteQuestionnaire } from "@/api/endPoint/questionnaire"
import { useProps } from "@/contexts/PropsContext"
import { QuestionInterface } from "@/libs/interfaces"

const AdminQuestionnaireList = ({
  allQuestionDetail,
  setAllQuestionDetail,
  page,
  setQuestionId
}: {
  allQuestionDetail: QuestionInterface[]
  setAllQuestionDetail: (allQuestionDetail: QuestionInterface[]) => void
  page: number
  setQuestionId: (questionId: string) => void
}) => {
  const { token } = useProps()
  const onEdit = (id: string) => {
    setQuestionId(id)
  }
  const onDelete = async (id: string) => {
    const result = await deleteQuestionnaire(id, token)
    if (result && result.status) {
      const newAllQuestionDetail = [
        ...allQuestionDetail.filter((i) => i._id !== id)
      ]
      setAllQuestionDetail([...newAllQuestionDetail])
      toast.success(result.message)
    }
  }

  return (
    <div className="flex w-full flex-col flex-wrap overflow-x-auto">
      <div className="flex justify-between gap-20 rounded-t-8 border-1 border-grey-light bg-blue-50 p-20 text-center">
        <div className="w-[120px] text-grey-med">Question No</div>
        <div className="w-[calc(100%-480px)] text-grey-med">Title</div>
        <div className="w-[120px] text-grey-med">Category</div>
        <div className="w-[120px] text-grey-med">Question Type</div>
        <div className="w-[120px] text-grey-med">Actions</div>
      </div>
      {allQuestionDetail && allQuestionDetail.length === 0 && (
        <div className="m-20 flex text-18 font-bold text-blue md:justify-center">
          No Question found
        </div>
      )}
      {allQuestionDetail &&
        allQuestionDetail.map((question: QuestionInterface, key: number) => (
          <div
            key={question._id}
            className="flex justify-between gap-20 border-b-1 border-grey-light bg-white p-13"
          >
            <div className="w-[120px] text-center text-grey-med">
              {page === 1
                ? String(key + 1).padStart(2, "0")
                : (page - 1) * 10 + key + 1}
            </div>
            <div className="w-[calc(100%-480px)] text-left text-grey-med" dangerouslySetInnerHTML={{ __html: question.title }}>
            </div>
            <div className="w-[120px] text-center text-grey-med">
              {question.sectionName}
            </div>
            <div className="w-[120px] text-center text-grey-med">
              {question.questionType}
            </div>
            <div className="flex w-[120px] justify-center gap-10">
              <span onClick={() => onEdit(question._id)}>
                <AiFillEdit className="cursor-pointer text-22 text-blue" />
              </span>
              <span onClick={() => onDelete(question._id)}>
                <RiDeleteBinFill className="cursor-pointer text-22 text-red" />
              </span>
            </div>
          </div>
        ))}
    </div>
  )
}

export default AdminQuestionnaireList
