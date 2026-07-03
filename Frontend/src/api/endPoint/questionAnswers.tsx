/* eslint-disable @typescript-eslint/no-explicit-any */
import { callDelete, callGet, callPost } from "@/api/integration/calls"
import { REQ } from "@/libs/constants"

export const retrieveFirstQuestion = async (token: string) => {
  return callGet(REQ.QUESTIONNAIRE.RETRIEVE_FIRST_QUESTION, token)
}

export const retrieveQuestionnaire = async (id: string, token: string) => {
  return callGet(REQ.QUESTIONNAIRE.RETRIEVE_QUESTION.replace(":id", id), token)
}

export const submitAnswer = async (
  questionId: string,
  answer: any,
  token: string
) => {
  return callPost(
    REQ.QUESTIONNAIRE.ANSWER.replace(":questionId", questionId),
    answer,
    token
  )
}

export const submitAnswerForSpecificDays = async (
  formData: any,
  token: string
) => {
  return callPost(REQ.QUESTIONNAIRE.SPECIFIC_DAYS_ANSWER, formData, token)
}

export const updateQuestionnaire = async (
  questionId: string,
  answer: any,
  token: string
) => {
  return callPost(
    REQ.QUESTIONNAIRE.UPDATE_QUESTION.replace(":id", questionId),
    answer,
    token
  )
}

export const deleteQuestionnaire = async (id: string, token: string) => {
  return callDelete(
    REQ.ADMIN.DELETE_QUESTIONNAIRE.replace(":id", id),
    {},
    token
  )
}
