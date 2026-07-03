import { Elements } from "@stripe/react-stripe-js"
import { loadStripe } from "@stripe/stripe-js"
import Image from "next/image"
import { useRouter } from "next/router"
import React, { useEffect, useState } from "react"

import Loader from "../Loader"

import CheckoutForm from "./CheckoutForm"

import { getPaymentIntent, productPlans } from "@/api/endPoint/financial"
import AdminButtonLoading from "@/components/admin/general/AdminButtonLoading"
import OnboardingTop from "@/components/onboarding/OnboardingTop"
import PaymentOption from "@/components/payment/PaymentOption"
import WrapperPage from "@/components/wrapper/WrapperPage"
import { useProps } from "@/contexts/PropsContext"
import { URL, STRIPE_KEY } from "@/libs/constants"
import { PriceInterface } from "@/libs/interfaces"

let stripePromise

const getStripe = () => {
  if (!stripePromise) {
    stripePromise = loadStripe(STRIPE_KEY)
  }
  return stripePromise
}

const Payment = () => {
  const router = useRouter()
  const { token } = useProps()

  const [option, setOption] = useState<PriceInterface>()
  const [optionList, setOptionList] = useState([])
  const [intent, setIntent] = useState()
  const [loading, setLoading] = useState<boolean>(false)
  const [btnLoading, setBtnLoading] = useState<boolean>(false)

  useEffect(() => {
    onLoad()
  }, [])

  const onLoad = async () => {
    setLoading(true)
    const result = await productPlans(token)
    if (result) {
      setOptionList(result)
    }
    setLoading(false)
  }

  const onHome = () => {
    router.push(URL.HOME)
  }

  const createPaymentIntent = async () => {
    setBtnLoading(true)
    let data = {
      paymentType: `${
        option?.type === "one_time" ? "ONE_TIME_PURCHASE" : "SUBSCRIPTION"
      }`,
      planId: `${option?.product}`,
      priceId: `${option?.id}`,
      amount: (Math.round(Number(option?.unit_amount_decimal)) / 100).toFixed(
        2
      ),
      currency: "usd"
    }
    const result = await getPaymentIntent(data, token)
    if (result) {
      setIntent(result.data.intent)
      await getStripe()
    }
    setBtnLoading(false)
  }

  return (
    <>
      <WrapperPage>
        <div className="flex h-full w-full flex-col gap-30 sm:gap-40 md:gap-60">
          <OnboardingTop handler={onHome} />
          {loading ? (
            <Loader />
          ) : (
            <div className="flex w-full flex-grow overflow-hidden sm:flex-grow-0 sm:rounded-10 sm:bg-white">
              <div className="flex h-full w-full flex-col">
                <Image
                  alt=""
                  className="relative mb-20 flex min-h-[160px] w-full object-cover object-right sm:mb-0 md:object-center"
                  src={"/img/banner.png"}
                  fill
                />

                <div className="w-full flex-grow p-0 sm:flex-grow-0 sm:p-30 md:p-40 lg:p-60">
                  <div className="flex h-full w-full flex-col">
                    {!intent ? (
                      <div className="mb-20 flex w-full flex-grow flex-col sm:flex-grow-0">
                        <div className="h-full w-full">
                          <div className="mb-34 w-full text-24 font-bold text-blue sm:text-36">
                            Get complete access to the 90-days program
                          </div>
                          <div className="flex w-full items-center gap-12 sm:gap-30">
                            {optionList &&
                              optionList.length > 0 &&
                              optionList.map(
                                (product) =>
                                  product.active && (
                                    <PaymentOption
                                      key={product.id}
                                      billed={
                                        product?.price?.recurring?.interval
                                          ? product?.price?.recurring?.interval
                                          : "One-Time"
                                      }
                                      handler={() => {
                                        setOption(product?.price)
                                      }}
                                      price={
                                        (
                                          Math.round(
                                            product.price.unit_amount
                                          ) / 100
                                        ).toFixed(2) +
                                        " " +
                                        product.price.currency.toUpperCase()
                                      }
                                      selected={
                                        product.price.id === option?.id
                                          ? true
                                          : false
                                      }
                                      title={product.name}
                                    />
                                  )
                              )}
                          </div>
                        </div>
                        {btnLoading ? (
                          <AdminButtonLoading />
                        ) : (
                          <button
                            className={`flex h-44 w-full items-center justify-center rounded-8 bg-blue text-white sm:mt-30 ${
                              !option
                                ? "cursor-not-allowed opacity-25"
                                : "cursor-pointer"
                            }`}
                            disabled={!option}
                            onClick={createPaymentIntent}
                          >
                            Continue
                          </button>
                        )}
                      </div>
                    ) : (
                      <div className="mb-20 flex w-full flex-grow flex-col sm:flex-grow-0">
                        <div className="h-full w-full">
                          {/* <div className="mb-34 w-full text-24 font-bold text-blue sm:text-36">
                                Get complete access to the 90-days program
                              </div> */}
                          <div className="flex w-full items-center gap-12 sm:gap-30">
                            {stripePromise && intent && (
                              <Elements
                                options={{
                                  clientSecret: intent["client_secret"]
                                }}
                                stripe={stripePromise}
                              >
                                <CheckoutForm option={option} />
                              </Elements>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </WrapperPage>
    </>
  )
}

export default Payment
