import { callPost } from "@/api/integration/calls"
import { REQ } from "@/libs/constants"

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const patientRegister = async (data: any) => {
  return callPost(REQ.PATIENT.REGISTER, data, "")
}
