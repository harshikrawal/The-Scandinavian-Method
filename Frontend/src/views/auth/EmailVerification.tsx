import React from "react"

import Overlay from "@/components/overlay/Overlay"
import WrapperOverlay from "@/components/wrapper/WrapperOverlay"
import IconLock from "@/public/img/lock.svg"

const EmailVerification = () => {
  const onResendEmail = () => {
    console.log("resend email")
  }

  return (
    <>
      <WrapperOverlay>
        <Overlay
          button={
            <button
              className="flex h-56 w-full items-center justify-center rounded-8 bg-blue text-white"
              onClick={onResendEmail}
            >
              Resend email
            </button>
          }
          text={
            "A confrimation link has been sent to harrell45@gmail.com. Follow the instructions to verify your email"
          }
          icon={<IconLock />}
          title={"Email verification"}
        />
      </WrapperOverlay>
    </>
  )
}

export default EmailVerification
