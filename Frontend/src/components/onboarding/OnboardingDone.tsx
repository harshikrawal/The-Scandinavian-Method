import Link from "next/link"
import React, { useEffect, useState } from "react"

import { SITE_URL } from "@/libs/constants"
import { ReportInterface } from "@/libs/interfaces"
import Loading from "@/public/img/loading.svg"

const OnboardingDone = ({ reportData }: { reportData?: ReportInterface }) => {
  const [step, setStep] = useState(0)
  const [titles] = useState([
    "Validating Inputs...",
    "Matching Data...",
    "Finalizing..."
  ])

  useEffect(() => {
    setTimeout(() => {
      setStep((step) => step + 1)
    }, 1000)

    setTimeout(() => {
      setStep((step) => step + 1)
    }, 2000)

    setTimeout(() => {
      setStep((step) => step + 1)
    }, 3000)
  }, [])

  return (
    <>
      {step < 3 ? (
        <div className="flex h-full w-full items-center justify-center">
          <div className="grid w-full grid-cols-1 gap-16">
            <div className="flex w-full justify-center">
              <Loading className="h-40 w-40 animate-spin" />
            </div>
            <div className="w-full text-center text-grey-med-2">
              {titles[step]}
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full">
          <div className="mb-16 w-full text-32 font-bold text-blue sm:text-40">
            Report
          </div>
          {/* <div className="mb-48 w-full rounded-8 bg-blue-light-2/20 p-16 text-12 text-grey-dark sm:text-14">
            The main problem is that Migraine is a syndrome defined by a collection of symptoms. The underlying causes
            of migraine are not the same in every person.
            <br />
            <br />
            There are several things we will aim to improve with the program. Your overall score is very high in most of
            the triggers we are focusing on, you are also in the danger of developing Diabetes Type 2.
          </div> */}
          <div className="mb-28 w-full text-16 font-bold text-grey-med sm:text-20">
            The evaluation form identified the following:
          </div>

          <div className="mb-14 w-full">
            <h2 className="mb-10 text-18 font-bold text-black sm:text-24">
              Body
            </h2>
            {reportData
              ?.filter((word) => word?.title === "Body")
              ?.map((val) => (
                <div
                  key={val.text}
                  className="w-full text-14 text-grey-dark sm:text-16"
                >
                  <ul className="ml-20">
                    <li className="list-disc">{val?.text}</li>
                  </ul>
                </div>
              ))}
          </div>

          <div className="mb-14 w-full ">
            <h2 className="mb-10 text-18 font-bold text-black sm:text-24">
              Exercise
            </h2>

            {reportData
              ?.filter((word) => word.title === "Exercise")
              ?.map((val) => (
                <div
                  key={val.text}
                  className="w-full text-14 text-grey-dark sm:text-16"
                >
                  <ul className="ml-20">
                    <li className="list-disc">{val?.text}</li>
                  </ul>
                </div>
              ))}
          </div>

          <div className="mb-14 w-full">
            <h2 className="mb-10 text-18 font-bold text-black sm:text-24">
              Mind
            </h2>
            {reportData
              ?.filter((word) => word?.title === "Mind")
              ?.map((val) => (
                <div
                  key={val.text}
                  className="w-full text-14 text-grey-dark sm:text-16"
                >
                  <ul className="ml-20">
                    <li className="list-disc">{val?.text}</li>
                  </ul>
                </div>
              ))}
          </div>

          <div className="mb-14 w-full ">
            <h2 className="mb-10 text-18 font-bold text-black sm:text-24">
              Nutrition
            </h2>
            {reportData
              ?.filter((word) => word.title === "Nutrition")
              ?.map((val) => (
                <div
                  key={val.text}
                  className="w-full text-14 text-grey-dark sm:text-16"
                >
                  <ul className="ml-20">
                    <li className="list-disc">{val?.text}</li>
                  </ul>
                </div>
              ))}
          </div>
          <div className="mb-14 w-full text-center font-bold text-blue-dark">
            <Link href={`${SITE_URL}/dashboard/profile`}>
              Back to Dashboard
            </Link>
          </div>
        </div>
      )}
    </>
  )
}

export default OnboardingDone
