import Link from "next/link"
import { useRouter } from "next/router"
import React from "react"

import { LinkInterface } from "@/libs/interfaces"

const NavToggles = ({
  toggles,
  cols = 2
}: {
  toggles: LinkInterface[]
  cols?: number
}) => {
  const router = useRouter()

  return (
    <>
      <div className={`grid w-full grid-cols-${cols} rounded-8 bg-white p-4`}>
        {toggles.map((toggle, key) => (
          <Link
            key={key}
            className={`flex h-40 w-full items-center justify-center rounded-8 text-16 font-bold ${
              router.pathname === toggle.link
                ? "bg-blue-dark text-white"
                : "text-grey-med"
            }`}
            href={toggle.link}
          >
            {toggle.title}
          </Link>
        ))}
      </div>
    </>
  )
}

export default NavToggles
