import Link from "next/link"
import React from "react"
import { MdKeyboardArrowLeft } from "react-icons/md"

import { URL } from "@/libs/constants"
import Logo from "@/public/img/logo.svg"

const OnboardingTop = ({ handler }: { handler?: () => void }) => {
  return (
    <>
      <div className={`grid w-full items-center gap-20 ${handler ? "grid-cols-[auto,1fr,auto]" : "grid-cols-1"}`}>
        {handler ? (
          <button className="flex h-56 w-56 items-center justify-center" onClick={handler}>
            <MdKeyboardArrowLeft className="text-20 text-blue" />
          </button>
        ) : (
          ""
        )}
        <div className="flex w-full justify-center">
          <Link href={URL.HOME}>
            <Logo className="h-80" />
          </Link>
        </div>
        {handler ? <div className="h-56 w-56"></div> : ""}
      </div>
    </>
  )
}

export default OnboardingTop
