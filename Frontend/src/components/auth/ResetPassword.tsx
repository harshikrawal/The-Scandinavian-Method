import Link from "next/link"
// import { useRouter } from "next/router"
import { useRouter } from "next/router"
import React, { useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "react-toastify"

import PasswordError from "../register/PasswordError"

import { resetPassword } from "@/api/endPoint/auth"
import AdminButtonLoading from "@/components/admin/general/AdminButtonLoading"
import OnboardingContent from "@/components/onboarding/OnboardingContent"
import OnboardingTop from "@/components/onboarding/OnboardingTop"
import WrapperPage from "@/components/wrapper/WrapperPage"
import { URL } from "@/libs/constants"
import InputField from "@/utils/inputs/InputField"

type LoginFormFields = {
  email: string
  password: string
}

const ResetPassword = () => {
  const {
    handleSubmit,
    register,
    formState: { errors }
  } = useForm<LoginFormFields>()

  const [loading, setLoading] = useState<boolean>(false)

  const router = useRouter()
  const reset_pass_token = router.query.token as string

  const changePassword = async (data: LoginFormFields) => {
    setLoading(true)
    await resetPassword(data, reset_pass_token)
    toast.success("Password Reset Successfully")
    setLoading(false)
    router.push(URL.LOGOUT)
  }

  return (
    <>
      <WrapperPage>
        <div className="flex h-full w-full flex-col gap-30 sm:gap-40 md:gap-60">
          <OnboardingTop />
          <OnboardingContent>
            <div className="relative flex w-full flex-grow items-center">
              <div className="grid h-full w-full grid-cols-1 items-center justify-between gap-20 sm:gap-36 lg:grid-cols-2 lg:gap-100">
                <div className="w-full">
                  <h1 className="mb-16 text-40 font-bold leading-[110%] text-blue-dark">
                    Reset Password !
                  </h1>
                  <p className="mb-0 font-semibold text-grey-dark">
                    Already have an account ?{" "}
                    <Link className="text-blue" href={URL.LOGIN}>
                      Login
                    </Link>
                  </p>
                </div>
                <div className="grid w-full grid-cols-1 gap-12">
                  <div className={"w-full"}>
                    <form
                      className="grid w-[360px] max-w-full grid-cols-1 gap-20 sm:gap-24"
                      onSubmit={handleSubmit(changePassword)}
                    >
                      <InputField
                        validations={{
                          required: { value: true, message: "** required" }
                        }}
                        error={errors["password"]?.message}
                        name={"password"}
                        placeholder="Enter password"
                        register={register}
                        title="Password"
                        type="password"
                      >
                        <PasswordError />
                      </InputField>
                      <InputField
                        validations={{
                          required: { value: true, message: "** required" }
                        }}
                        error={errors["confirmPassword"]?.message}
                        name={"password"}
                        placeholder="Confirm password"
                        register={register}
                        title="Confirm Password"
                        type="password"
                      />
                      {loading ? (
                        <AdminButtonLoading />
                      ) : (
                        <button
                          className={
                            "tr flex h-56 w-full items-center justify-center rounded-8 bg-blue text-16 font-semibold text-white"
                          }
                          type="submit"
                        >
                          Save new password
                        </button>
                      )}
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </OnboardingContent>
        </div>
      </WrapperPage>
    </>
  )
}

export default ResetPassword
