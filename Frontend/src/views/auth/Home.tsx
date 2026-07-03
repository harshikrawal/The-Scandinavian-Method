import Image from "next/image"
import Link from "next/link"
import React from "react"
import { useCookies } from "react-cookie"
import { MdKeyboardArrowRight } from "react-icons/md"

import WrapperPage from "@/components/wrapper/WrapperPage"
import { URL } from "@/libs/constants"
import LogoWhite from "@/public/img/logo_white.svg"

const Home = () => {
  const [cookies] = useCookies(["token", "user"])
  return (
    <>
      <div className="min-h-screen relative w-full">
        <div className="fixed left-0 top-0 h-screen w-full">
          <Image
            alt=""
            className="absolute left-0 top-0 h-full w-full object-cover"
            src={"/img/splash.png"}
            fill
          />
          <div className="absolute left-0 top-0 h-screen w-full bg-grey-dark-1/60"></div>
        </div>
        <div className="relative w-full">
          <WrapperPage>
            <div className="flex min-h-[100vh] w-full flex-col">
              <Link
                className="absolute top-10 right-20 text-white md:top-56 md:right-56"
                href={URL.LOGOUT}
              >
                Logout
              </Link>
              <div className="mb-80 flex w-full justify-center text-center">
                <LogoWhite className="h-70" />
              </div>
              <div className="mb-0 flex w-full flex-grow items-end justify-center sm:mb-60 sm:flex-grow-0">
                <div className="grid w-[720px] grid-cols-1 gap-14 sm:gap-24">
                  <div className="w-full text-left text-42 font-bold text-white sm:text-center md:text-56">
                    These 90 days will change your life
                  </div>
                  <div className="mb-40 flex w-full justify-center sm:mb-0">
                    <div className="w-[367px] text-left text-16 text-white sm:text-center">
                      Scientific Proven Methods to Reduce Migraine and
                      Tension-Type Headache
                    </div>
                  </div>

                  <div className="flex w-full justify-center">
                    <Link
                      href={
                        cookies?.user?.isPaid
                          ? URL.DASHBOARD.PROFILE
                          : URL.ONBOARDING.BASE
                      }
                      className="px-66 relative mb-22 flex h-56 w-full items-center justify-center rounded-8 bg-blue sm:w-[330px] lg:mb-0"
                    >
                      <div className="text-16 font-semibold text-white">
                        {cookies?.user?.isPaid
                          ? "Go to dashboard"
                          : "Start my Assessment"}
                      </div>
                      <div className="absolute top-0 right-0 flex h-56 w-56 items-center justify-center">
                        <MdKeyboardArrowRight className="text-24 text-white" />
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </WrapperPage>
        </div>
      </div>
    </>
  )
}

export default Home
