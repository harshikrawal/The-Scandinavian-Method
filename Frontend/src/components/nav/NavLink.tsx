import Link from "next/link"
import { useRouter } from "next/router"
import React, { useState } from "react"
import { MdKeyboardArrowRight } from "react-icons/md"

import Wrapper from "@/components/wrapper/Wrapper"
import { LinkInterface, LinkNavInterface } from "@/libs/interfaces"

const NavLink = ({ link }: { link: LinkNavInterface }) => {
  const router = useRouter()

  const [open, setOpen] = useState<boolean>(false)

  return (
    <>
      <div className="grid w-full grid-cols-1 gap-20">
        {link.dropdown ? (
          <button className="group flex w-full justify-between" onClick={() => setOpen(!open)}>
            <div className="flex items-center gap-16">
              <div className="flex h-24 w-24 items-center justify-center first:text-grey-med first:group-hover:text-grey-dark">
                {link.icon}
              </div>
              <div className="text-16 font-medium text-grey-med group-hover:text-grey-dark">{link.title}</div>
            </div>
            <MdKeyboardArrowRight
              className={`text-20 text-grey-med group-hover:text-grey-dark ${open ? "rotate-90 transform" : ""}`}
            />
          </button>
        ) : (
          <Link className="group flex w-full justify-between" href={link.link}>
            <div className="flex items-center gap-16">
              <div
                className={`flex h-24 w-24 items-center justify-center ${
                  !link.dropdown && router.pathname === link.link
                    ? "first:text-blue"
                    : "first:text-grey-med first:group-hover:text-grey-dark"
                }`}
              >
                {link.icon}
              </div>
              <div className="text-16 font-medium text-grey-med group-hover:text-grey-dark">{link.title}</div>
            </div>
          </Link>
        )}
        {link.dropdown ? (
          <Wrapper open={open}>
            <div className="grid w-full grid-cols-1 gap-2 border-l-1 border-grey-light">
              {link.dropdown.map((link: LinkInterface, key: number) => (
                <Link
                  key={key}
                  className={`flex h-40 w-full items-center pl-38 font-medium ${
                    router.pathname === link.link ? `text-blue` : `text-grey-med-2 hover:text-blue`
                  }`}
                  href={link.link}
                >
                  {link.title}
                </Link>
              ))}
            </div>
          </Wrapper>
        ) : (
          ""
        )}
      </div>
    </>
  )
}

export default NavLink
