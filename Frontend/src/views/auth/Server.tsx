import Link from "next/link"
import React from "react"

import Overlay from "@/components/overlay/Overlay"
import WrapperOverlay from "@/components/wrapper/WrapperOverlay"
import { URL } from "@/libs/constants"
import IconServer from "@/public/img/server.svg"

const Server = () => {
  return (
    <>
      <WrapperOverlay>
        <Overlay
          button={
            <Link className="flex h-56 w-full items-center justify-center rounded-8 bg-blue text-white" href={URL.HOME}>
              Take me Home
            </Link>
          }
          icon={<IconServer />}
          text={"We are currently having issues with our server. Keep reloading this page or try again later"}
          title={"Internal Server Error"}
        />
      </WrapperOverlay>
    </>
  )
}

export default Server
