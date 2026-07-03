import React, { useState } from "react"
import { UseFormRegister, Path } from "react-hook-form"
import { HiEye, HiEyeOff } from "react-icons/hi"

const InputField = <TFormValues extends Record<string, unknown>>({
  name,
  title,
  value,
  placeholder,
  defaultValue,
  type,
  children,
  handler,
  register,
  error,
  validations,
  autocomplete
}: {
  name: Path<TFormValues>
  title: string
  value?: string
  placeholder: string
  defaultValue?: string
  type?: string
  children?: JSX.Element
  register?: UseFormRegister<TFormValues>
  error?: string
  validations?: {}
  autocomplete?: string
  handler?: (value: string) => void
}) => {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="grid w-full grid-cols-1 gap-8">
      <div className="text-16 text-grey-dark">{title}</div>
      <div className="relative w-full">
        <input
          className={`placeholder-theme-grey-med-2 flex h-56 w-full appearance-none items-center rounded-8 border-1 border-grey-med-2 px-18 text-16 text-grey-dark placeholder:text-grey-med-2 focus:outline-none focus:border-blue-500 ${
            type === "password" ? "pr-76" : ""
          } 
          ${error ? "border-red bg-rose-50" : ""}`}
          {...register?.(name, {
            valueAsNumber: type === "number",
            ...validations
          })}
          autoComplete={autocomplete}
          defaultValue={defaultValue}
          placeholder={placeholder}
          type={showPassword ? "text" : type ?? "text"}
          value={value}
          onChange={(e) => handler?.(e.target.value)}
        />
        {type === "password" && (
          <button
            className="absolute top-0 right-0 flex h-56 w-56 items-center justify-center"
            type="button"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <HiEye aria-hidden="true" className="text-18 text-gray-400" />
            ) : (
              <HiEyeOff aria-hidden="true" className="text-18 text-gray-400" />
            )}
          </button>
        )}
      </div>
      <p className="mt-1 ml-1 h-5 text-sm text-red">{error}</p>
      {children}
    </div>
  )
}

export default InputField
