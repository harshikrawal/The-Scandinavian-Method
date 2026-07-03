import Link from "next/link"
import React from "react"

import Overlay from "@/components/overlay/Overlay"
import WrapperOverlay from "@/components/wrapper/WrapperOverlay"
import { URL } from "@/libs/constants"
import IconMaintenance from "@/public/img/maintenance.svg"

const Maintenance = () => {
  return (
    <>
      <WrapperOverlay>
        <Overlay
          button={
            <Link className="flex h-56 w-full items-center justify-center rounded-8 bg-blue text-white" href={URL.HOME}>
              Take me Home
            </Link>
          }
          icon={<IconMaintenance />}
          text={"We will be back for better soon. Thank you for your patience"}
          title={"We are under maintenance"}
        />
      </WrapperOverlay>
    </>
  )
}

export default Maintenance
