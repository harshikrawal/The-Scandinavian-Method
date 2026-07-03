"use client"

import Link from "next/link"
import { useRouter } from "next/router"
import React, { useState } from "react"
import { useForm } from "react-hook-form"
import { HiEye, HiEyeOff } from "react-icons/hi"
import { toast } from "react-toastify"

import { login } from "@/api/endPoint/auth"
import AdminButtonLoading from "@/components/admin/general/AdminButtonLoading"
import OnboardingContent from "@/components/onboarding/OnboardingContent"
import OnboardingTop from "@/components/onboarding/OnboardingTop"
import WrapperPage from "@/components/wrapper/WrapperPage"
import { useProps } from "@/contexts/PropsContext"
import { COOKIE, URL } from "@/libs/constants"

type LoginFormFields = {
  email: string
  password: string
}

const Login = () => {
  const { handleSubmit } = useForm<LoginFormFields>()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)

  const [isPaid, setIsPaid] = useState<boolean>(false)

  const { setUser, setToken, setAuthenticated, setCookie } = useProps()

  const [loading, setLoading] = useState<boolean>(false)

  const router = useRouter()

  const onLogin = async () => {
    const formData: LoginFormFields = {
      email: email,
      password: password
    }
    if (!email || email.length <= 1 || !password || !password.length) {
      toast.error("please enter valid email and password.")
      return
    }
    setLoading(true)
    const result = await login(formData)

    if (result && result.status) {
      setIsPaid(result?.data?.user?.isPaid)
      setUser(result.data.user)
      setToken(result.data.token)
      setCookie(
        "user",
        {
          id: result?.data?.user?._id,
          role: result?.data?.user?.role,
          isPaid: result?.data?.user?.isPaid
        },
        COOKIE
      )
      setCookie("token", result.data.token, COOKIE)
      setAuthenticated(true)

      router
        .push(
          result?.data?.user?.role === "admin"
            ? URL.ADMIN.BASE
            : isPaid
            ? URL.DASHBOARD.PROFILE
            : URL.HOME_AFTER_LOGIN
        )

        .catch((error) => {
          toast.error(error)
        })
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
              <div
                className="grid h-full w-full
              grid-cols-1 items-center justify-between gap-20 sm:gap-36 lg:grid-cols-2 lg:gap-100"
              >
                <div className="w-full">
                  <h1 className="mb-16 text-40 font-bold leading-[110%] text-blue-dark">
                    Welcome to back!
                  </h1>
                  <p className="mb-0 font-semibold text-grey-dark">
                    New user?{" "}
                    <Link className="text-blue" href={URL.REGISTER}>
                      Create an account
                    </Link>
                  </p>
                  <p className="mb-0 font-semibold text-grey-dark lg:mb-56">
                    Forgot password ?{" "}
                    <Link className="text-blue" href={URL.FORGOT_PASSWORD}>
                      Forgot Password
                    </Link>
                  </p>
                </div>
                <div className="grid w-full grid-cols-1 gap-12">
                  <div className={`w-full`}>
                    <form
                      autoComplete="randomstring"
                      className="grid w-full grid-cols-1 gap-24"
                      onSubmit={handleSubmit(onLogin)}
                    >
                      <input
                        autoComplete="on"
                        className="rounded-md border border-gray-500 py-[15px] px-[10px]"
                        name="email"
                        placeholder="Enter email address"
                        type="text"
                        required
                        onChange={(e) => setEmail(e.target.value)}
                      />
                      <div className="relative">
                        <input
                          autoComplete="on"
                          className="placeholder-theme-grey-med-2 flex h-56 w-full appearance-none items-center rounded-8 border-1 border-grey-med-2 px-18 pr-76 text-16 text-grey-dark placeholder:text-grey-med-2"
                          name="password"
                          placeholder="Enter password"
                          type={showPassword ? "text" : "password"}
                          required
                          onChange={(e) => setPassword(e.target.value)}
                        />

                        <button
                          className="absolute top-0 right-0 flex h-56 w-56 items-center justify-center"
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? (
                            <HiEye
                              aria-hidden="true"
                              className="text-18 text-gray-400"
                            />
                          ) : (
                            <HiEyeOff
                              aria-hidden="true"
                              className="text-18 text-gray-400"
                            />
                          )}
                        </button>
                      </div>
                      {loading ? (
                        <AdminButtonLoading />
                      ) : (
                        <button
                          className={
                            "line-clamp-nonetr flex h-56 w-full items-center justify-center rounded-8 bg-blue text-16 font-semibold text-white"
                          }
                          type="submit"
                        >
                          Login to account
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

export default Login
