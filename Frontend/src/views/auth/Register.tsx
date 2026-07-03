import Link from "next/link"
import { useRouter } from "next/router"
import React, { useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "react-toastify"

import { patientRegister } from "@/api/endPoint/patientAuth"
import OnboardingContent from "@/components/onboarding/OnboardingContent"
import OnboardingTop from "@/components/onboarding/OnboardingTop"
import PasswordError from "@/components/register/PasswordError"
import WrapperPage from "@/components/wrapper/WrapperPage"
import { URL } from "@/libs/constants"
import { getAgeOptions } from "@/libs/helpers"
import InputField from "@/utils/inputs/InputField"
import SelectField from "@/utils/inputs/SelectField"

type RegisterFormFeilds = {
  firstName: string
  lastName: string
  age: string
  email: string
  password: string
  confirmPassword: string
}

const Register = () => {
  const router = useRouter()
  const [socials, setSocials] = useState(true)
  const {
    handleSubmit,
    register,
    setError,
    formState: { errors }
  } = useForm<RegisterFormFeilds>()

  const onRegister = async (data: RegisterFormFeilds) => {
    if (data.password.length <= 8) {
      setError(
        "password",
        { type: "invalid", message: "** invalid password " },
        { shouldFocus: true }
      )
    } else if (data.password !== data.confirmPassword) {
      setError(
        "confirmPassword",
        { type: "invalid", message: "** password doesn't match" },
        { shouldFocus: true }
      )
    } else {
      // eslint-disable-next-line no-extra-semi
      ;(async function foo() {
        const result = await patientRegister(data)
        if (result && result.status) {
          toast.success(result.message)
          router.push(URL.LOGIN)
        }
      })()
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
                    Welcome to <br /> The Scandinavian Method
                  </h1>
                  <p className="mb-0 font-semibold text-grey-dark lg:mb-56">
                    Existing user?{" "}
                    <Link className="text-blue" href={URL.LOGIN}>
                      Log in
                    </Link>
                  </p>
                  {/* <div className="hidden w-full lg:block">
                    <SocialButtons />
                  </div> */}
                </div>
                <div className="grid w-full grid-cols-1 gap-12">
                  <button
                    className="flex h-56 w-full items-center justify-center rounded-8 bg-blue text-16 font-semibold text-white lg:hidden"
                    onClick={() => setSocials(!socials)}
                  >
                    Sign up with {socials ? "email" : "socials"}
                  </button>
                  <div className={`w-full ${socials ? "hidden lg:block" : ""}`}>
                    <form
                      className="grid w-full grid-cols-1 gap-24"
                      onSubmit={handleSubmit(onRegister)}
                    >
                      <InputField
                        validations={{
                          required: { value: true, message: "** required" }
                        }}
                        autocomplete={"randomstring"}
                        error={errors["firstName"]?.message}
                        name={"firstName"}
                        placeholder="Enter first name"
                        register={register}
                        title="First Name"
                        type="text"
                      />
                      <InputField
                        validations={{
                          required: { value: true, message: "** required" }
                        }}
                        autocomplete={"randomstring"}
                        error={errors["lastName"]?.message}
                        name={"lastName"}
                        placeholder="Enter last name"
                        register={register}
                        title="Last Name"
                        type="text"
                      />
                      <SelectField
                        validations={{
                          required: { value: true, message: "** required" }
                        }}
                        error={errors["age"]?.message}
                        name="age"
                        options={getAgeOptions(16, 100)}
                        register={register}
                        title="Age"
                        value={register["age"]}
                      />
                      <InputField
                        validations={{
                          required: { value: true, message: "** required" }
                        }}
                        autocomplete={"randomstring"}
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
                        autocomplete={"new-password"}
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
                        autocomplete={"new-password"}
                        error={errors["confirmPassword"]?.message}
                        name={"confirmPassword"}
                        placeholder="Confirm password"
                        register={register}
                        title="Confirm Password"
                        type="password"
                      />
                      <button
                        className={
                          "tr flex h-56 w-full items-center justify-center rounded-8 bg-blue text-16 font-semibold text-white"
                        }
                        type="submit"
                      >
                        Create account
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

export default Register
