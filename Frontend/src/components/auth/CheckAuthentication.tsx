import { useRouter } from "next/router"
import React, { useEffect } from "react"

import OnboardingContent from "../onboarding/OnboardingContent"
import OnboardingTop from "../onboarding/OnboardingTop"
import WrapperPage from "../wrapper/WrapperPage"

import { checkAuthentication } from "@/api/endPoint/auth"
import { useProps } from "@/contexts/PropsContext"
import { COOKIE, URL } from "@/libs/constants"

const CheckAuthentication = () => {
  const router = useRouter()
  const { setCookie, setToken, setAuthenticated, setUser } = useProps()
  const { email, token } = router.query

  useEffect(() => {
    if (!router.isReady) {
      return
    }
    onLoad()
  }, [router.isReady])

  const onLoad = async () => {
    const result = await checkAuthentication(email as string, token as string)
    if (result && result.status) {
      setUser(result.data)
      setToken(result.data.accessToken)
      setCookie("token", result.data.accessToken, COOKIE)
      setCookie("user", { role: result.data.role }, COOKIE)
      setAuthenticated(true)
      router.push(URL.ADMIN.BASE)
    } else {
      router.push(URL.ADMIN.LOGIN)
    }
  }

  return (
    <>
      <WrapperPage>
        <div className="flex h-full w-full flex-col gap-30 sm:gap-40 md:gap-60">
          <OnboardingTop />
          <OnboardingContent>
            <div className="relative flex w-full flex-grow items-center">
              <div className="grid h-full w-full grid-cols-1 items-center justify-center gap-20 text-center">
                <h2 className="text-26 md:text-32">
                  Authenticating, Please wait..
                </h2>
              </div>
            </div>
          </OnboardingContent>
        </div>
      </WrapperPage>
    </>
  )
}

export default CheckAuthentication
