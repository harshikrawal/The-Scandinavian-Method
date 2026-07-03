import React from "react"

import OnboardingTop from "@/components/onboarding/OnboardingTop"
import WrapperPage from "@/components/wrapper/WrapperPage"

const WrapperOverlay = ({ children }: { children: JSX.Element }) => {
  return (
    <>
      <WrapperPage nopad>
        <div className="flex h-full w-full flex-col gap-30 sm:gap-40 md:gap-60">
          <div className="hidden sm:block">
            <OnboardingTop />
          </div>
          <div className="flex w-full flex-grow items-center overflow-hidden bg-white p-20 sm:rounded-10 sm:p-30 md:p-40 lg:p-60 xl:p-100">
            {children}
          </div>
        </div>
      </WrapperPage>
    </>
  )
}

export default WrapperOverlay
