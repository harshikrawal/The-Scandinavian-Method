import { useStripe, useElements, PaymentElement } from "@stripe/react-stripe-js"
import { useRouter } from "next/router"
import React, { useState } from "react"

import AdminButtonLoading from "@/components/admin/general/AdminButtonLoading"
import { URL } from "@/libs/constants"

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CheckoutForm = ({ option }: { option: any }) => {
  const [btnLoading, setBtnLoading] = useState<boolean>(false)
  const stripe = useStripe()
  const elements = useElements()
  const router = useRouter()

  const handleSubmit = async (event) => {
    setBtnLoading(true)
    // We don't want to let default form submission happen here,
    // which would refresh the page.
    event.preventDefault()

    if (!stripe || !elements) {
      // Stripe.js has not yet loaded.
      // Make sure to disable form submission until Stripe.js has loaded.
      return
    }

    let result
    if (option?.type === "one_time") {
      result = await stripe.confirmPayment({
        //`Elements` instance that was used to create the Payment Element "if_required"
        elements,
        redirect: "if_required"
      })
    } else {
      result = await stripe.confirmSetup({
        //`Elements` instance that was used to create the Payment Element "if_required"
        elements,
        redirect: "if_required"
      })
    }

    if (result.error) {
      // Show error to your customer (for example, payment details incomplete)
    } else {
      router.push(URL.REPORT)
      // Your customer will be redirected to your `return_url`. For some payment
      // methods like iDEAL, your customer will be redirected to an intermediate
      // site first to authorize the payment, then redirected to the `return_url`.
    }
    setBtnLoading(false)
  }

  return (
    <form className="w-full" onSubmit={handleSubmit}>
      <PaymentElement />

      {btnLoading ? (
        <AdminButtonLoading />
      ) : (
        <>
          <button
            className={`flex h-44 w-full cursor-pointer items-center justify-center rounded-8 bg-blue text-white sm:mt-30`}
            disabled={!stripe}
          >
            Submit
          </button>
        </>
      )}
    </form>
  )
}

export default CheckoutForm
