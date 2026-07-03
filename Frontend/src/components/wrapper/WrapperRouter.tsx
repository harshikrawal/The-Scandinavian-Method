import React, { Suspense } from "react"
import { Switch } from "react-router"

import AnimationLoading from "@/components/animations/AnimationLoading"

const WrapperRouter = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Suspense fallback={<AnimationLoading />}>
        <Switch>{children}</Switch>
      </Suspense>
    </>
  )
}

export default WrapperRouter
