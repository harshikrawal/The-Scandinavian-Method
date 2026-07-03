/* eslint-disable @typescript-eslint/no-explicit-any */
import { callGet, callPut } from "@/api/integration/calls"
import { REQ } from "@/libs/constants"

export const status = async (token: string) => {
  return callGet(REQ.DASHBOARD.STATUS, token)
}

export const revenue = async (startTime: string, endTime: string, token: string) => {
  return callGet(REQ.DASHBOARD.REVENUE.replace(":startTime", startTime).replace(":endTime", endTime), token)
}

export const getUserData = async (id: string, token: string) => {
  return callGet(REQ.DASHBOARD.USER.replace(":id", id), token)
}

export const updateUserData = async (id: string, data: any, token: string) => {
  return callPut(REQ.DASHBOARD.USER.replace(":id", id), data, token)
}
