import React from "react"
import { Path, UseFormRegister } from "react-hook-form"

import { SelectOptionInterface } from "@/libs/interfaces"

const SelectField = <TFormValues extends Record<string, unknown>>({
  name,
  value,
  title,
  options,
  handler,
  register,
  error,
  defaultValue,
  validations
}: {
  name: Path<TFormValues>
  value?: string
  title: string
  options: SelectOptionInterface[]
  handler?: (value: string) => void
  register?: UseFormRegister<TFormValues>
  error?: string | undefined
  validations?: {}
  defaultValue?: string
}) => {
  return (
    <div className="my-4">
      <label className="text-16 text-grey-dark">{title}</label>
      <div className="relative mt-8 w-full">
        <select
          className={`placeholder-theme-grey-med-2 flex h-56 w-full cursor-pointer appearance-none items-center rounded-8 border-1 border-grey-med-2 px-18 text-16 text-grey-dark placeholder:text-grey-med-2 ${
            error ? "border-red bg-rose-50" : ""
          }`}
          {...register?.(name, { ...validations })}
          defaultValue={defaultValue}
          value={value}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) => handler?.(e.target.value)}
        >
          <option disabled hidden selected>
            Select an Option
          </option>
          {options.length > 0 ? (
            options.map((el) => {
              return (
                <option key={el.value} value={el.value}>
                  {el.title}
                </option>
              )
            })
          ) : (
            <option disabled>No options loaded</option>
          )}
        </select>
        <p className="mt-1 ml-1 h-5 text-sm text-red">{error}</p>
      </div>
    </div>
  )
}

export default SelectField
