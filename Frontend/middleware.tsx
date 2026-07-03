import { NextRequest, NextResponse } from "next/server"

import { URL as PATHS } from "@/libs/constants"

// const urls = [PATHS.EMAIL.CONFIRMATION, PATHS.HOME, PATHS.MAINTENANCE, PATHS.SERVER]

// const urlsNoUser = [PATHS.REGISTER, PATHS.LOGIN]

const adminLogin = [PATHS.ADMIN.LOGIN]

const urlsUser = [
  PATHS.EMAIL.VERIFICATION,
  PATHS.PAYMENT,
  PATHS.ONBOARDING.BASE,
  PATHS.ONBOARDING.BODY,
  PATHS.ONBOARDING.MIND,
  PATHS.ONBOARDING.EXERCISE,
  PATHS.ONBOARDING.NUTRITION,
  PATHS.ONBOARDING.VALIDATION,
  PATHS.ONBOARDING.THANKYOU
]

const urlsDashboard = [
  PATHS.DASHBOARD.BASE,
  PATHS.DASHBOARD.EXERCISES.GENERAL,
  PATHS.DASHBOARD.EXERCISES.POSTURAL,
  PATHS.DASHBOARD.NUTRITION.EXAMPLES,
  PATHS.DASHBOARD.NUTRITION.INFORMATION,
  PATHS.DASHBOARD.PROFILE,
  PATHS.DASHBOARD.STRESS
]

const urlAdmin = [
  PATHS.ADMIN.BASE,
  PATHS.ADMIN.STATISTICS,
  PATHS.ADMIN.EXERCISES.GENERAL,
  PATHS.ADMIN.EXERCISES.POSTURAL,
  PATHS.ADMIN.NUTRITION.EXAMPLES,
  PATHS.ADMIN.NUTRITION.INFORMATION,
  PATHS.ADMIN.STRESS,
  PATHS.ADMIN.QUESTIONNAIRE
]
export default function middleware(req: NextRequest) {
  const { url, cookies } = req
  const token = cookies.get("token")?.value
  const userString = cookies.get("user")?.value
  const user = userString ? JSON.parse(userString) : null

  const authenticated = token === undefined ? false : true

  const urlsAuth = [...urlAdmin]
  const urlsPatient = [...urlsDashboard, ...urlsUser]

  if (url === "/" && !authenticated) {
    return NextResponse.redirect(
      new URL(authenticated ? PATHS.HOME_AFTER_LOGIN : PATHS.LOGIN, req.url)
    )
  }

  if (url.substring(url.lastIndexOf("/") + 1) === "" && !authenticated) {
    return NextResponse.redirect(new URL(PATHS.LOGIN, req.url))
  }

  if (adminLogin.some((i) => url.includes(i))) {
    return NextResponse.next()
  }

  if (
    authenticated &&
    user?.role === "patient" &&
    user?.isPaid === true &&
    urlsUser.some((i) => url.includes(i))
    // url.substring(url.lastIndexOf("/") + 1) === ""
  ) {
    return NextResponse.redirect(new URL(PATHS.DASHBOARD.PROFILE, req.url))
  }

  if (
    authenticated &&
    user?.role === "patient" &&
    user?.isPaid === false &&
    urlsDashboard.some((i) => url.includes(i))
  ) {
    return NextResponse.redirect(new URL(PATHS.ONBOARDING.BASE, req.url))
  }

  if (
    authenticated &&
    user?.role === "admin" &&
    urlsUser.some((i) => url.includes(i))
  ) {
    return NextResponse.redirect(new URL(PATHS.ADMIN.BASE, req.url))
  }

  if (
    (!authenticated || user?.role !== "patient") &&
    urlsPatient.some((i) => url.includes(i))
  ) {
    return NextResponse.redirect(new URL(PATHS.LOGOUT, req.url))
  } else if (
    (!authenticated || user?.role !== "admin") &&
    urlsAuth.some((i) => url.includes(i))
  ) {
    return NextResponse.redirect(new URL(PATHS.LOGOUT, req.url))
  } else {
    return NextResponse.next()
  }
}
