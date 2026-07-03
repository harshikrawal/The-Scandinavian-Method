import Link from "next/link"
import { useRouter } from "next/router"
import React, { useState } from "react"
import { FiLogOut } from "react-icons/fi"

import NavLink from "@/components/nav/NavLink"
import NavToggles from "@/components/nav/NavToggles"
import { useProps } from "@/contexts/PropsContext"
import { URL } from "@/libs/constants"
import { LinkInterface, LinkNavInterface } from "@/libs/interfaces"
import IconExercise from "@/public/img/exercise.svg"
import Logo from "@/public/img/logo.svg"
import IconNutrition from "@/public/img/nutrition.svg"
import IconProfile from "@/public/img/profile.svg"
import IconStress from "@/public/img/stress.svg"

const Nav = ({
  title,
  greeting,
  side,
  toggles,
  cols
}: {
  title: string
  greeting?: boolean
  side?: JSX.Element
  toggles?: LinkInterface[]
  cols?: number
}) => {
  const router = useRouter()

  const { user } = useProps()

  const [links] = useState<LinkNavInterface[]>([
    {
      icon: <IconProfile className="h-20 w-20 fill-current" />,
      title: "Profile",
      link: URL.DASHBOARD.PROFILE
    },
    {
      icon: <IconExercise className="h-24 w-24 fill-current" />,
      title: "Exercises",
      link: URL.DASHBOARD.EXERCISES.GENERAL,
      dropdown: [
        {
          title: "Information",
          link: URL.DASHBOARD.EXERCISES.INFORMATION
        },
        {
          title: "General",
          link: URL.DASHBOARD.EXERCISES.GENERAL
        },
        {
          title: "Postural",
          link: URL.DASHBOARD.EXERCISES.POSTURAL
        }
      ]
    },
    {
      icon: <IconNutrition className="h-24 w-24 fill-current" />,
      title: "Nutrition",
      link: URL.DASHBOARD.NUTRITION.EXAMPLES,
      dropdown: [
        {
          title: "Information",
          link: URL.DASHBOARD.NUTRITION.INFORMATION
        },
        {
          title: "Examples",
          link: URL.DASHBOARD.NUTRITION.EXAMPLES
        }
      ]
    },
    {
      icon: <IconStress className="h-22 w-22 fill-current" />,
      title: "Stress",
      link: URL.DASHBOARD.STRESS
    },
    {
      icon: <FiLogOut className="h-20 w-20 fill-current" />,
      title: "Logout",
      link: URL.LOGOUT
    }
  ])

  return (
    <>
      <div className="fixed top-0 left-0 bottom-0 z-20 hidden w-[300px] flex-col border-r-1 border-grey-light bg-white xl:flex">
        <Link
          className="flex h-100 w-full items-center justify-center"
          href={URL.DASHBOARD.PROFILE}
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
      <div className="fixed left-[299px] right-0 top-0 z-10 hidden h-100 items-center justify-between bg-blue-dark px-40 xl:flex">
        {greeting ? (
          <>
            <div className="grid grid-cols-1 gap-2">
              <div className="text-18 font-semibold text-white">{title}</div>
              <div className="text-24 font-bold text-white">
                {user?.firstName} {user?.lastName}
              </div>
            </div>
            {/* <div className="text-18 font-bold text-white">Week 1</div> */}
          </>
        ) : (
          <>
            <div className="text-24 font-bold text-white">{title}</div>
            {side ? side : ""}
          </>
        )}
      </div>
      <div className="fixed bottom-0 left-0 z-10 grid h-80 w-full min-w-[320px] grid-cols-5 items-center border-t-1 border-grey-light bg-white px-16 py-8 xl:hidden">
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
      <div className="sticky top-0 left-0 z-10 grid w-full grid-cols-1 gap-24 rounded-b-16 bg-blue-dark p-20 xl:hidden">
        <div className="flex w-full items-center justify-between">
          {greeting ? (
            <>
              <div className="grid grid-cols-1 gap-2">
                <div className="text-18 font-semibold text-white">{title}</div>
                <div className="text-24 font-bold text-white">Diana</div>
              </div>
              <div className="text-18 font-bold text-white">Week 1</div>
            </>
          ) : (
            <>
              <div className="text-24 font-bold text-white">{title}</div>
              {side ? side : ""}
            </>
          )}
        </div>
        {toggles ? <NavToggles cols={cols} toggles={toggles} /> : ""}
      </div>
    </>
  )
}

export default Nav
