/* eslint-disable @typescript-eslint/no-explicit-any */
import { callDelete, callGet, callPost, callPut } from "@/api/integration/calls"
import { REQ } from "@/libs/constants"

export const listExercises = async (
  pageNo: string,
  perPage: string,
  tagId: string,
  searchString: string,
  exerciseType: string,
  sortField: string,
  sortOrder: string,
  token: string
) => {
  return callGet(
    REQ.EXERCISE.LIST_EXERCISE.replace(":pageNo", pageNo)
      .replace(":perPage", perPage)
      .replace(":tagId", tagId)
      .replace(":searchString", searchString)
      .replace(":exerciseType", exerciseType)
      .replace(":sortField", sortField)
      .replace(":sortOrder", sortOrder),
    token
  )
}

export const listExercisesTags = async (token: string) => {
  return callGet(REQ.EXERCISE.LIST_EXERCISE_TAGS, token)
}

export const programExercisesForUser = async (token: string) => {
  return callGet(REQ.EXERCISE.USER_EXERCISE_PROGRAM, token)
}
export const postureExercisesForUser = async (token: string) => {
  return callGet(REQ.EXERCISE.USER_EXERCISE_PROGRAM_POSTURAL, token)
}
export const generalExercisesForUser = async (token: string) => {
  return callGet(REQ.EXERCISE.USER_EXERCISE_PROGRAM_GENERAL, token)
}

export const generalAndPostureExerciseForUser = async (token: string) => {
  return callGet(REQ.EXERCISE.USER_EXERCISE_PROGRAM_GENERAL_POSTURAL, token)
}
export const markAsComplete = async (
  token: string,
  id: string,
  templateID: string,
  data: string,
  exerciseType?: string
) => {
  return callPut(REQ.EXERCISE.USER_EXERCISE_MARK_AS_DONE.replace(":id", id).replace(":templateId",templateID).replace(":exerciseType",exerciseType),
    data,
    token
  )
}

export const addTag = async (id: string, title: any, token: string) => {
  return callPost(
    REQ.EXERCISE.ADD_TAG.replace(":id", id),
    { title: title },
    token
  )
}

export const addTagInfo = async (info: any, token: string) => {
  return callPost(REQ.EXERCISE.ADD_TAG_INFO, info, token)
}

export const updateTagInfo = async (id: string, info: any, token: string) => {
  return callPut(REQ.EXERCISE.UPDATE_TAG_INFO.replace(":id", id), info, token)
}

export const updateTag = async (
  id: string,
  tagId: string,
  value: string,
  token: string
) => {
  return callPut(
    REQ.EXERCISE.DELETE_TAG.replace(":id", id).replace(":tagId", tagId),
    {
      title: value
    },
    token
  )
}

export const deleteTag = async (id: string, tagId: string, token: string) => {
  return callDelete(
    REQ.EXERCISE.DELETE_TAG.replace(":id", id).replace(":tagId", tagId),
    {},
    token
  )
}

export const deleteTagInfo = async (id: string, token: string) => {
  return await callDelete(
    REQ.EXERCISE.DELETE_TAG_INFO.replace(":id", id),
    {},
    token
  )
}
