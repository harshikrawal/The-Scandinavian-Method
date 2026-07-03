import { useRouter } from "next/router"
import React, { useEffect, useState } from "react"
import { toast } from "react-toastify"

import { resendAdminLogin } from "@/api/endPoint/auth"
import Overlay from "@/components/overlay/Overlay"
import WrapperOverlay from "@/components/wrapper/WrapperOverlay"
import { useProps } from "@/contexts/PropsContext"
import { URL } from "@/libs/constants"
import IconVerification from "@/public/img/verification.svg"

const EmailLogin = () => {
  const { user } = useProps()
  const router = useRouter()
  const [countDown, setCountDown] = useState(30)

  useEffect(() => {
    onLoad()
  }, [])

  const onLoad = () => {
    if (!(user && user.email)) {
      router.push(URL.ADMIN.LOGIN)
    }
  }

  const onResendEmail = async () => {
    const result = await resendAdminLogin(user.email)

    if (result && result.status) {
      setCountDown(30)
      toast.success("Email sent successfully")
    }
  }

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let interval: any
    if (countDown > 0) {
      interval = setInterval(() => {
        setCountDown(countDown - 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [countDown])

  return (
    <>
      <WrapperOverlay>
        <Overlay
          button={
            <div className="flex justify-center gap-5 font-bold text-gray-400">
              <button
                className={`flex items-center justify-center ${countDown > 0 ? "" : "text-blue"}`}
                disabled={countDown > 0 ? true : false}
                onClick={onResendEmail}
              >
                Resend email
              </button>
              {countDown > 0 && <div className="flex items-center justify-center ">({countDown}s)</div>}
            </div>
          }
          icon={<IconVerification />}
          text={`For your security, we want to make sure it is you trying to login. Follow the instruction sent to your email to continue`}
          title={"Admin Verification"}
        />
      </WrapperOverlay>
    </>
  )
}

export default EmailLogin
