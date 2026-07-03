/* eslint-disable @typescript-eslint/no-explicit-any */
import { callGet, callPost } from "@/api/integration/calls"
import { REQ } from "@/libs/constants"

export const productPlans = async (token: string) => {
  return callGet(REQ.PAYMENT.PRODUCT_PLANS, token)
}

export const reportBlock = async (token: string) => {
  return callGet(REQ.PAYMENT.REPORT_BLOCK, token)
}

export const getPaymentIntent = async (answer: any, token: string) => {
  return callPost(REQ.PAYMENT.CHECKOUT, answer, token)
}
