import React from "react"

const PaymentOption = ({
  title,
  price,
  billed,
  save,
  selected,
  handler
}: {
  title: string
  price: number | string
  billed: string
  save?: string
  selected: boolean
  handler: () => void
}) => {
  return (
    <>
      <button
        className={`grid w-full max-w-full grid-cols-1 rounded-10 border-2 p-12 sm:p-20 ${
          selected ? "border-blue" : "border-grey-light"
        }`}
        onClick={handler}
      >
        <div className="mb-12 w-full text-center text-12 text-grey-dark sm:text-14">{title}</div>
        <div className="mb-4 w-full text-center text-40 font-bold text-blue">{price}</div>
        <div className="w-full text-center text-14 text-grey-med-2">{billed}</div>
        <div className="h-20 w-full text-center font-semibold text-blue">{save}</div>
      </button>
    </>
  )
}

export default PaymentOption
