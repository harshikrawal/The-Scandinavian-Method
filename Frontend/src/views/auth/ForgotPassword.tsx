import Link from "next/link"
// import { useRouter } from "next/router"
import React, { useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "react-toastify"

import { forgotPassword } from "@/api/endPoint/auth"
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

const ForgotPassword = () => {
  const {
    handleSubmit,
    register,
    formState: { errors }
  } = useForm<LoginFormFields>()

  //   const { setUser, setToken, setAuthenticated, setCookie } = useProps()

  const [loading, setLoading] = useState<boolean>(false)
  //   const router = useRouter()

  const onLogin = async (data: LoginFormFields) => {
    setLoading(true)
    const result = await forgotPassword(data)
    if (result && result?.message) {
      toast.success(result?.message)
    }
    setLoading(false)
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
                    Forgot Password !
                  </h1>
                  <p className="mb-0 font-semibold text-grey-dark">
                    Already have an account ?{" "}
                    <Link className="text-blue" href={URL.LOGIN}>
                      Login
                    </Link>
                  </p>
                </div>
                <div className="grid w-full grid-cols-1 gap-12">
                  <div className={`w-full`}>
                    <form
                      className="grid w-full grid-cols-1 gap-24"
                      onSubmit={handleSubmit(onLogin)}
                    >
                      <InputField
                        validations={{
                          required: { value: true, message: "** required" }
                        }}
                        error={errors["email"]?.message}
                        name={"email"}
                        placeholder="Enter email address"
                        register={register}
                        title="Email address"
                        type="email"
                      />
                      {loading ? (
                        <AdminButtonLoading />
                      ) : (
                        <button
                          className={
                            "line-clamp-nonetr flex h-56 w-full items-center justify-center rounded-8 bg-blue text-16 font-semibold text-white"
                          }
                          type="submit"
                        >
                          Continue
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

export default ForgotPassword
