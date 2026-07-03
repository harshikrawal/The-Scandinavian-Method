import React from "react"

const OnboardingContent = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <div className="flex w-full flex-grow items-center rounded-16 sm:bg-white">
        <div className="flex min-h-full w-full flex-col items-start gap-30 p-0 sm:p-30 md:p-40 lg:p-60">
          {children}
        </div>
      </div>
    </>
  )
}

export default OnboardingContent
