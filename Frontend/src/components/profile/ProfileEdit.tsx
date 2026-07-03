import { useRouter } from "next/router"
import React, { useState } from "react"
import { useForm } from "react-hook-form"
import { MdCheck, MdKeyboardArrowLeft, MdLock } from "react-icons/md"
import { toast } from "react-toastify"

import AdminButtonLoading from "../admin/general/AdminButtonLoading"

import { forgotPassword, resetPassword } from "@/api/endPoint/auth"
import { updateUserData } from "@/api/endPoint/dashboard"
import { useProps } from "@/contexts/PropsContext"
import { getAgeOptions } from "@/libs/helpers"
import { UserInterface } from "@/libs/interfaces"
import InputField from "@/utils/inputs/InputField"
import SelectField from "@/utils/inputs/SelectField"

type ProfileFormFeilds = {
  firstName: string;
  lastName: string;
  age: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const ProfileEdit = ({
  handlerEdit,
  data,
  getUserData,
}: {
  getUserData: () => void;
  handlerEdit: (x: boolean) => void;
  data: UserInterface;
}) => {
  const { token } = useProps()

  const router = useRouter()
  const reset_pass_token = router.query.token as string

  const {
    handleSubmit,
    register,
    setError,
    formState: { errors },
  } = useForm<ProfileFormFeilds>()

  const [save, setSave] = useState<boolean>(false)
  const [changed, setChanged] = useState<boolean>(false)
  const [btnLoading, setBtnLoading] = useState<boolean>(false)

  const editProfile = async (updatedData: ProfileFormFeilds) => {
    setBtnLoading(true)
    const result = await updateUserData(data?._id, updatedData, token)
    if (result && result.status) {
      getUserData()
      toast.success(result?.message)
      setSave(false)
      handlerEdit(false)
    } else {
      toast.error(result?.message)
    }
    setBtnLoading(false)
  }

  const changePassword = async (data: ProfileFormFeilds) => {
    if (data.password !== data.confirmPassword) {
      setError("confirmPassword", { type: "invalid", message: "** password doesn't match" }, { shouldFocus: true })
      return
    } else {
      await resetPassword(data, reset_pass_token)
    }
    setChanged(true)
  }

  const reset_pass = async () => {
    const result = await forgotPassword({ email: data.email })
    if (result && result?.message) {
      toast.success(result?.message)
    }
    setSave(false)
  }

  return (
    <>
        <button className="flex items-center gap-2 mb-4 text-gray-700" onClick={() => handlerEdit(false)}>
          <MdKeyboardArrowLeft className="text-2xl" />
          <div className="text-lg font-semibold">Back</div>
        </button>

    <div className="flex w-full justify-center p-4 bg-gray-100 min-h-screen">
      <div className="w-full max-w-lg bg-white shadow-lg rounded-lg p-48 space-y-6">
        {save ? (
          <div className="space-y-6">
            {changed ? (
              <>
                <div className="flex flex-col items-center space-y-6 py-10">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-500">
                    <MdCheck className="text-white text-2xl" />
                  </div>
                  <div className="text-xl font-semibold text-gray-700">Password changed</div>
                </div>
                <button
                  className="w-full h-12 flex items-center justify-center rounded-md bg-blue-500 text-white text-lg font-semibold transition duration-200 hover:bg-blue-600"
                  onClick={() => {
                    setSave(false)
                    handlerEdit(false)
                  }}
                >
                  Back to profile
                </button>
              </>
            ) : (
              <>
                <form className="space-y-6" onSubmit={handleSubmit(changePassword)}>
                  <div className="relative">
                    <label className="absolute left-3 top-3 text-gray-500"><MdLock /></label>
                    <InputField
                      validations={{
                        required: { value: true, message: "** required" },
                      }}
                      error={errors["password"]?.message}
                      name={"password"}
                      placeholder="Enter password"
                      register={register}
                      title="Password"
                      type="password"
                    />
                    <ul className="pl-4 list-disc text-gray-600 text-sm space-y-1">
                      <li>Must be at least 8 characters long</li>
                      <li>Must contain combination of letters and numbers</li>
                    </ul>
                  </div>
                  <div className="relative">
                    <label className="absolute left-3 top-3 text-gray-500"><MdLock /></label>
                    <InputField
                      validations={{
                        required: { value: true, message: "** required" },
                      }}
                      error={errors["confirmPassword"]?.message}
                      name={"confirmPassword"}
                      placeholder="Confirm password"
                      register={register}
                      title="Confirm Password"
                      type="password"
                    />
                  </div>
                  <button
                    className="w-full h-12 flex items-center justify-center rounded-md bg-blue-500 text-white text-lg font-semibold transition duration-200 hover:bg-blue-600"
                    type="submit"
                  >
                    Save new password
                  </button>
                </form>
              </>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            <form className="space-y-6" onSubmit={handleSubmit(editProfile)}>
              <div className="relative">
                <label className="subpixel-antialiased text-amber-950 left-3 top-3"></label>
                <InputField
                  validations={{
                    required: { value: true, message: "** required" },
                  }}
                  defaultValue={data?.firstName}
                  error={errors["firstName"]?.message}
                  name={"firstName"}
                  placeholder="Enter first name"
                  register={register}
                  title="First Name"
                  type="text"
                />
              </div>
              <div className="relative">
                <label className="antialiased hover:subpixel-antialiased left-3 top-3 text-gray-500"></label>
                <InputField
                  validations={{
                    required: { value: true, message: "** required" },
                  }}
                  defaultValue={data?.lastName}
                  error={errors["lastName"]?.message}
                  name={"lastName"}
                  placeholder="Enter last name"
                  register={register}
                  title="Last Name"
                  type="text"
                />
              </div>
              <div className="relative">
                <label className="absolute left-3 top-3 text-gray-500"></label>
                <SelectField
                  validations={{
                    required: { value: true, message: "** required" },
                  }}
                  defaultValue={data?.age.toString()}
                  error={errors["age"]?.message}
                  name="age"
                  options={getAgeOptions(16, 100)}
                  register={register}
                  title="Age"
                />
              </div>
              {btnLoading ? (
                <AdminButtonLoading />
              ) : (
                <div className="pt-12">
                <button
                  className={"tr h-56 w-full rounded-8 bg-blue-dark text-16 font-semibold text-white hover:bg-blue text-center"}
                  type="submit"
                >
                  Save
                </button>

                </div>
              )}
            </form>
            <button
              className={"tr h-56 w-full rounded-8 bg-blue-dark text-16 font-semibold text-white hover:bg-blue"}
              onClick={() => reset_pass()}
            >
              Change password
            </button>
          </div>
        )}
      </div>
    </div>
    </>
  )
}

export default ProfileEdit
