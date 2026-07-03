import { useRouter } from "next/router"
import React, { useEffect, useState } from "react"

import Loader from "../Loader"

import { reportBlock } from "@/api/endPoint/financial"
import OnboardingDone from "@/components/onboarding/OnboardingDone"
import OnboardingTop from "@/components/onboarding/OnboardingTop"
import WrapperPage from "@/components/wrapper/WrapperPage"
import { useProps } from "@/contexts/PropsContext"
import { COOKIE, URL } from "@/libs/constants"
import { ReportInterface } from "@/libs/interfaces"

const Report = () => {
  const router = useRouter()
  const { token, setCookie } = useProps()

  const [loading, setLoading] = useState<boolean>(false)
  const [reportData, setReportData] = useState<ReportInterface>()

  useEffect(() => {
    onLoad()
  }, [])

  const onLoad = async () => {
    setLoading(true)
    const result = await reportBlock(token)
    if (result && result.data) {
      if (result.data.user.isPaid) {
        setCookie(
          "user",
          {
            id: result?.data?.user?._id,
            role: result?.data?.user?.role,
            isPaid: result?.data?.user?.isPaid
          },
          COOKIE
        )
      }
      setReportData(result.data.reports)
    }
    setLoading(false)
  }

  const onHome = () => {
    router.push(URL.HOME)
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
                <div className="w-full flex-grow p-0 sm:flex-grow-0 sm:p-30 md:p-40 lg:p-60">
                  <div className="flex h-full w-full flex-col">
                    <OnboardingDone reportData={reportData} />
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

export default Report
