/* eslint-disable @typescript-eslint/no-explicit-any */
import { callGet, callPost } from "@/api/integration/calls"
import { REQ } from "@/libs/constants"

export const adminLogin = async (data: any) => {
  return callPost(REQ.ADMIN_LOGIN, data, "")
}

export const resendAdminLogin = async (email: string) => {
  return callPost(REQ.ADMIN.RESEND_ADMIN_LOGIN, { email: email }, "")
}

export const checkAuthentication = async (
  email: string,
  loginSecure: string
) => {
  return callGet(
    REQ.CHECK_AUTHENTICATION.replace(":email", email).replace(
      ":loginSecure",
      loginSecure
    ),
    ""
  )
}

export const login = async (data: any) => {
  return callPost(REQ.LOGIN, data, "")
}

export const forgotPassword = async (data: any) => {
  return callPost(REQ.FORGOT_PASSWORD, data, "")
}

export const resetPassword = async (data: any, token: string) => {
  return callPost(REQ.RESET_PASSWORD.replace(":token", token), data, "")
}
