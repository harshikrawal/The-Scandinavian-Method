/* eslint-disable @typescript-eslint/no-explicit-any */
import { callDelete, callGet, callPost, callPut } from "@/api/integration/calls"
import { REQ } from "@/libs/constants"

export const stressManagement = async (token: string) => {
  return callGet(REQ.STRESS.LIST_STRESS_CATEGORIES, token)
}

export const searchStressManagement = async (
  pageNo: string,
  perPage: string,
  searchString: string,
  categoryId: string,
  sortField: string,
  sortOrder: string,
  token: string
) => {
  return callGet(
    REQ.STRESS.LIST_STRESS.replace(":pageNo", pageNo)
      .replace(":perPage", perPage)
      .replace(":searchString", searchString)
      .replace(":categoryId", categoryId)
      .replace(":sortField", sortField)
      .replace(":sortOrder", sortOrder),
    token
  )
}

export const addStressCategory = async (info: any, token: string) => {
  return callPost(REQ.STRESS.LIST_STRESS_CATEGORIES, info, token)
}

export const updateStressCategory = async (info: any, id: string, token: string) => {
  return callPut(REQ.STRESS.UPDATE_STRESS_CATEGORIES.replace(":id", id), info, token)
}

export const deleteStressCategory = async (id: string, token: string) => {
  return callDelete(REQ.STRESS.UPDATE_STRESS_CATEGORIES.replace(":id", id), {}, token)
}

export const addStress = async (id: string, info: any, token: string) => {
  return callPost(REQ.STRESS.ADD_STRESS.replace(":id", id), info, token)
}

export const updateStress = async (id: string, detailId: string, info: any, token: string) => {
  return callPut(REQ.STRESS.UPDATE_STRESS.replace(":id", id).replace(":detailId", detailId), info, token)
}

export const deleteStress = async (id: string, detailId: string, token: string) => {
  return callDelete(REQ.STRESS.UPDATE_STRESS.replace(":id", id).replace(":detailId", detailId), {}, token)
}
