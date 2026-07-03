/* eslint-disable @typescript-eslint/no-explicit-any */
import { callDelete, callGet, callPost, callPut } from "@/api/integration/calls"
import { REQ } from "@/libs/constants"

export const retrieveExerciseInformation = async (token: string) => {
  return callGet(REQ.EXERCISE_INFORMATION.LIST_EXERCISE_INFORMATION, token)
}

export const createExerciseInformation = async (info: any, token: string) => {
  return callPost(REQ.EXERCISE_INFORMATION.ADD_EXERCISE_INFORMATION, info, token)
}

export const updateExerciseInformation = async (id: string, info: any, token: string) => {
  return callPut(REQ.EXERCISE_INFORMATION.UPDATE_EXERCISE_INFORMATION.replace(":id", id), info, token)
}

export const deleteExerciseInformation = async (id: string, token: string) => {
  return callDelete(REQ.EXERCISE_INFORMATION.DELETE_EXERCISE_INFORMATION.replace(":id", id), {}, token)
}
