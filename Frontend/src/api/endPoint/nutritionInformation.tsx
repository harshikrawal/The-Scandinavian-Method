/* eslint-disable @typescript-eslint/no-explicit-any */
import { callDelete, callGet, callPost, callPut } from "@/api/integration/calls"
import { REQ } from "@/libs/constants"

export const retrieveNutritionInformation = async (token: string) => {
  return callGet(REQ.NUTRITION_INFORMATION.LIST_NUTRITION_INFORMATION, token)
}

export const createNutritionInformation = async (info: any, token: string) => {
  return callPost(REQ.NUTRITION_INFORMATION.ADD_NUTRITION_INFORMATION, info, token)
}

export const updateNutritionInformation = async (id: string, info: any, token: string) => {
  return callPut(REQ.NUTRITION_INFORMATION.UPDATE_NUTRITION_INFORMATION.replace(":id", id), info, token)
}

export const deleteNutritionInformation = async (id: string, token: string) => {
  return callDelete(REQ.NUTRITION_INFORMATION.DELETE_NUTRITION_INFORMATION.replace(":id", id), {}, token)
}
