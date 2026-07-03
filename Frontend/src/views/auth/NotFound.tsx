import Link from "next/link"
import React from "react"

import Overlay from "@/components/overlay/Overlay"
import WrapperOverlay from "@/components/wrapper/WrapperOverlay"
import { URL } from "@/libs/constants"
import IconNotFound from "@/public/img/notfound.svg"

const NotFound = () => {
  return (
    <>
      <WrapperOverlay>
        <Overlay
          button={
            <Link className="flex h-56 w-full items-center justify-center rounded-8 bg-blue text-white" href={URL.HOME}>
              Take me Home
            </Link>
          }
          icon={<IconNotFound />}
          text={"Looks like you got lost. But don't worry, we found a way to take you back in time."}
          title={"Page Not Found"}
        />
      </WrapperOverlay>
    </>
  )
}

export default NotFound
