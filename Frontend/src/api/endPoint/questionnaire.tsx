import { callDelete, callGet, callPut } from "@/api/integration/calls"
import { REQ } from "@/libs/constants"

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const createQuestionnaire = async (data: any, token: string) => {
  return callPut(REQ.ADMIN.CREATE_QUESTIONNAIRE, data, token)
}

export const listAllQuestionnaires = async (token: string) => {
  return callGet(REQ.ADMIN.LIST_ALL_QUESTIONNAIRE, token)
}

export const listQuestionnaire = async (pageNo: string, perPage: string, token: string) => {
  return callGet(REQ.ADMIN.LIST_QUESTIONNAIRE.replace(":pageNo", pageNo).replace(":perPage", perPage), token)
}

export const deleteQuestionnaire = async (id: string, token: string) => {
  return callDelete(REQ.ADMIN.DELETE_QUESTIONNAIRE.replace(":id", id), {}, token)
}

export const searchQuestionnaires = async (
  pageNo: string,
  perPage: string,
  categoryType: string,
  searchString: string,
  token: string
) => {
  return callGet(
    REQ.ADMIN.SEARCH_QUESTIONNAIRE.replace(":pageNo", pageNo)
      .replace(":perPage", perPage)
      .replace(":categoryType", categoryType)
      .replace(":searchString", searchString),
    token
  )
}

export const listExercises = async (token: string) => {
  return callGet(REQ.ADMIN.LIST_EXERCISES, token)
}

export const exercisesByTitle = async (title: string, token: string) => {
  return callGet(REQ.ADMIN.EXERCISES_BY_TITLE.replace(":text", title), token)
}

export const exerciseDays = async (exerciseParentId: string, token: string) => {
  return callGet(REQ.EXERCISE.GET_EXERCISE_DAYS.replace(":exerciseParentId", exerciseParentId), token)
}

export const exerciseListByTagId = async (tagId: string, token: string) => {
  return callGet(REQ.EXERCISE.GET_EXERCISE_LIST_BY_TAG_ID.replace(":tagId", tagId), token)
}
