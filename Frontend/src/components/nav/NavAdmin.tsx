import Link from "next/link"
import { useRouter } from "next/router"
import React, { useState } from "react"
import { FaClipboardList } from "react-icons/fa"
import { FiLogOut } from "react-icons/fi"
import { MdHome } from "react-icons/md"

import NavLink from "@/components/nav/NavLink"
import NavToggles from "@/components/nav/NavToggles"
import { URL } from "@/libs/constants"
import { LinkInterface, LinkNavInterface } from "@/libs/interfaces"
import IconExercise from "@/public/img/exercise.svg"
import Logo from "@/public/img/logo.svg"
import IconNutrition from "@/public/img/nutrition.svg"
import IconStress from "@/public/img/stress.svg"

const NavAdmin = ({
  title,
  toggles,
  cols = 2
}: {
  title: string
  toggles?: LinkInterface[]
  cols?: number
}) => {
  const router = useRouter()

  const [links] = useState<LinkNavInterface[]>([
    {
      icon: <MdHome className="h-22 w-22 fill-current" />,
      title: "Dashboard",
      link: URL.ADMIN.STATISTICS
    },
    {
      icon: <IconExercise className="h-24 w-24 fill-current" />,
      title: "Exercises",
      link: URL.ADMIN.EXERCISES.GENERAL,
      dropdown: [
        {
          title: "Information",
          link: URL.ADMIN.EXERCISES.INFORMATION
        },
        {
          title: "General",
          link: URL.ADMIN.EXERCISES.GENERAL
        },
        {
          title: "Postural",
          link: URL.ADMIN.EXERCISES.POSTURAL
        }
      ]
    },
    {
      icon: <IconNutrition className="h-24 w-24 fill-current" />,
      title: "Nutrition",
      link: URL.ADMIN.NUTRITION.EXAMPLES,
      dropdown: [
        {
          title: "Information",
          link: URL.ADMIN.NUTRITION.INFORMATION
        },
        {
          title: "Examples",
          link: URL.ADMIN.NUTRITION.EXAMPLES
        }
      ]
    },
    {
      icon: <IconStress className="h-22 w-22 fill-current" />,
      title: "Stress",
      link: URL.ADMIN.STRESS
    },
    {
      icon: <FaClipboardList className="h-22 w-22 fill-current" />,
      title: "Questionnaire",
      link: URL.ADMIN.QUESTIONNAIRE
    },
    {
      icon: <FiLogOut className="h-22 w-22 fill-current" />,
      title: "Log out",
      link: URL.LOGOUT
    }
  ])

  return (
    <>
      <div className="fixed top-0 left-0 bottom-0 hidden w-[300px] flex-col border-r-1 border-grey-light bg-white xl:flex">
        <Link
          className="flex h-100 w-full items-center justify-center"
          href={URL.ADMIN.BASE}
        >
          <Logo className="h-60" />
        </Link>
        <div className="flex w-full flex-grow items-start overflow-scroll px-50 py-24">
          <div className="grid w-full grid-cols-1 gap-30">
            {links.map((link: LinkNavInterface, key: number) => (
              <NavLink key={key} link={link} />
            ))}
          </div>
        </div>
      </div>
      <div className="sticky right-0 top-0 z-20 grid grid-cols-1 gap-24 bg-blue-dark p-24 xl:fixed xl:left-[299px] xl:h-100 xl:px-40">
        <div className="text-24 font-bold text-white sm:text-32">{title}</div>
        <div className="w-full xl:hidden">
          {toggles ? <NavToggles cols={cols} toggles={toggles} /> : ""}
        </div>
      </div>
      <div className="fixed bottom-0 left-0 z-20 grid h-80 w-full min-w-[320px] grid-cols-6 items-center break-all border-t-1 border-grey-light bg-white px-16 py-8 xl:hidden">
        {links.map((link, key) => (
          <Link
            key={key}
            className="grid w-full grid-cols-1 gap-2"
            href={link.link}
          >
            <div
              className={`flex w-full justify-center ${
                router.pathname.includes(link.link)
                  ? "first:text-blue"
                  : "first:text-grey-med"
              }`}
            >
              {link.icon}
            </div>
            {/* <div
              className={`w-full text-center text-14 font-medium ${
                router.pathname.includes(link.link) ? "text-blue" : "text-grey-med"
              }`}
            >
              {link.title}
            </div> */}
          </Link>
        ))}
      </div>
    </>
  )
}

export default NavAdmin
