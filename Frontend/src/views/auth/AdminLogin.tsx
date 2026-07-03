import Link from "next/link"
import { useRouter } from "next/router"
import React from "react"
import { useForm } from "react-hook-form"

import { adminLogin } from "@/api/endPoint/auth"
import OnboardingContent from "@/components/onboarding/OnboardingContent"
import OnboardingTop from "@/components/onboarding/OnboardingTop"
import WrapperPage from "@/components/wrapper/WrapperPage"
import { useProps } from "@/contexts/PropsContext"
import { URL } from "@/libs/constants"
import InputField from "@/utils/inputs/InputField"

type LoginFormFields = {
  email: string
  password: string
}

const AdminLogin = () => {
  const {
    handleSubmit,
    register,
    formState: { errors }
  } = useForm<LoginFormFields>()

  const { setUser, user } = useProps()

  const router = useRouter()

  const onLogin = async (data: LoginFormFields) => {
    const result = await adminLogin(data)

    if (result && result.status) {
      setUser({ ...user, email: data.email })
      router.push(URL.EMAIL.LOGIN_VERIFICATION)
    }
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
                    Welcome to back!
                  </h1>
                  <p className="mb-0 font-semibold text-grey-dark lg:mb-56">
                    New user?{" "}
                    <Link className="text-blue" href={URL.REGISTER}>
                      Create an account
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
                      />
                      <button
                        className={
                          "line-clamp-nonetr flex h-56 w-full items-center justify-center rounded-8 bg-blue text-16 font-semibold text-white"
                        }
                        type="submit"
                      >
                        Login to account
                      </button>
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

export default AdminLogin
