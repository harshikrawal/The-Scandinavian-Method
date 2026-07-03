import Link from "next/link"
import React from "react"
import { MdCheck } from "react-icons/md"

import Overlay from "@/components/overlay/Overlay"
import WrapperOverlay from "@/components/wrapper/WrapperOverlay"
import { URL } from "@/libs/constants"

const EmailConfirmation = () => {
  return (
    <>
      <WrapperOverlay>
        <Overlay
          button={
            <Link
              className="flex h-56 w-full items-center justify-center rounded-8 bg-blue text-white"
              href={URL.HOME}
            >
              Proceed to login
            </Link>
          }
          icon={
            <div className="flex h-48 w-48 items-center justify-center rounded-4 bg-blue-light">
              <MdCheck className="text-24 text-white" />
            </div>
          }
          text={"Your email has been verified!"}
          title={"Email verified!"}
        />
      </WrapperOverlay>
    </>
  )
}

export default EmailConfirmation
