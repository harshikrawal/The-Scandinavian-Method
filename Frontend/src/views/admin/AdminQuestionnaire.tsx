import React, { useCallback, useEffect, useState } from "react"
import { BsPlusLg } from "react-icons/bs"

import AdminQuestionnaireList from "./AdminQuestionnaireList"

import { retrieveQuestionnaire } from "@/api/endPoint/questionAnswers"
import {
  listAllQuestionnaires,
  searchQuestionnaires
} from "@/api/endPoint/questionnaire"
import AdminButtonSave from "@/components/admin/general/AdminButtonSave"
import AdminDropdown from "@/components/admin/general/AdminDropdown"
import AdminInput from "@/components/admin/general/AdminInput"
import NavAdmin from "@/components/nav/NavAdmin"
import { Pagination } from "@/components/pagination/Pagination"
import WrapperDashboard from "@/components/wrapper/WrapperDashboard"
import { useProps } from "@/contexts/PropsContext"
import { QuestionInterface, QuestionListInterface } from "@/libs/interfaces"
import Questionnaire from "@/public/img/questionnaire.svg"
import AddQuestion from "@/views/admin/AddQuestion"

const AdminQuestionnaire = () => {
  const { token } = useProps()
  const [addQuestion, setAddQuestion] = useState(false)
  const [allQuestion, setAllQuestion] = useState<QuestionListInterface[]>()
  const [allQuestionDetail, setAllQuestionDetail] =
    useState<QuestionInterface[]>()
  const [categoryList] = useState(["Body", "Mind", "Exercise", "Nutrition"])
  const [questionTypeList] = useState(["User Select", "User Enter"])
  const [category, setCategory] = useState("")
  const [searchString, setSearchString] = useState("")
  const [perPage] = useState(10)
  const [pageNo, setPageNo] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [total, setTotal] = useState(0)
  const [questionId, setQuestionId] = useState("")
  const [question, setQuestion] = useState<QuestionInterface>()

  useEffect(() => {
    getAllQuestionnaires()
    search()
  }, [pageNo, perPage])

  useEffect(() => {
    if (questionId) {
      editQuestion(questionId)
    }
  }, [questionId])

  useEffect(() => {
    setPageNo(1)
    search()
  }, [category, searchString])

  useEffect(() => {
    getAllQuestionnaires()
  }, [allQuestionDetail])

  const editQuestion = async (id: string) => {
    const result = await retrieveQuestionnaire(id, token)
    if (result && result.status) {
      setQuestion(result.data)
      setAddQuestion(true)
    }
  }
  const getAllQuestionnaires = async () => {
    const result = await listAllQuestionnaires(token)
    if (result && result.status) {
      setAllQuestion(result.data)
    }
  }

  const search = async () => {
    const result = await searchQuestionnaires(
      pageNo.toString(),
      perPage.toString(),
      category === "All" ? "" : category,
      searchString,
      token
    )
    if (result && result.status) {
      setAllQuestionDetail(result.data)
      setTotalPages(result.totalPages)
      setTotal(result.totalQuestions)
    }
  }

  const handleUpdate = useCallback(() => {
    setPageNo(1)
    search()
  }, [])

  const handlePages = useCallback((updatePage: number) => {
    setPageNo(updatePage)
  }, [])

  const handleAddQuestion = useCallback(() => {
    setAddQuestion(!addQuestion)
  }, [])

  return (
    <>
      <NavAdmin title={"Questionnaire"} />
      <WrapperDashboard side>
        <div className="pb-50">
          {addQuestion && (
            <AddQuestion
              allQuestion={allQuestion}
              categoryList={categoryList}
              handleUpdate={handleUpdate}
              question={question}
              questionTypeList={questionTypeList}
              setAddQuestion={setAddQuestion}
              setQuestion={setQuestion}
              setQuestionId={setQuestionId}
            />
          )}

          {!addQuestion && allQuestion?.length > 0 && (
            <div className="flex w-full flex-col justify-center gap-16 p-20 md:p-50">
              <div className="flex w-full flex-wrap items-center justify-between gap-10">
                <div
                  className="flex items-center justify-center rounded-8 bg-blue py-15 px-30 font-bold text-white"
                  onClick={() => setAddQuestion(true)}
                >
                  <BsPlusLg /> &nbsp; Add New Questionnaire
                </div>
                <div className="flex w-auto items-center gap-10">
                  <div className="w-auto">
                    <AdminDropdown
                      handler={setCategory}
                      options={["All", ...categoryList]}
                      placeholder={"Category Type"}
                      value={category}
                    />
                  </div>
                  <div className="w-1/3 md:w-250">
                    <AdminInput
                      handler={setSearchString}
                      placeholder={"Search"}
                      title={""}
                      value={searchString}
                    />
                  </div>
                </div>
              </div>
              <AdminQuestionnaireList
                allQuestionDetail={allQuestionDetail}
                page={pageNo}
                setAllQuestionDetail={setAllQuestionDetail}
                setQuestionId={setQuestionId}
              />
              {totalPages >= 1 && (
                <Pagination
                  handlePagination={handlePages}
                  page={pageNo}
                  perPage={perPage}
                  total={total}
                  totalPages={totalPages}
                />
              )}
            </div>
          )}
          {!addQuestion && allQuestion?.length <= 0 && (
            <div className="flex h-full w-full flex-col items-center justify-center gap-16 px-20 text-gray-600">
              <Questionnaire className="w-full md:w-auto" />
              <div className="mt-40 text-32 font-bold">No questions yet</div>
              <AdminButtonSave
                handler={handleAddQuestion}
                title="Add Question"
              />
            </div>
          )}
        </div>
      </WrapperDashboard>
    </>
  )
}

export default AdminQuestionnaire
