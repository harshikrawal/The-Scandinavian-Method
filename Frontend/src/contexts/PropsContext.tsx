import { useRouter } from "next/router"
import React, { createContext, useEffect, useState } from "react"
import { useCookies } from "react-cookie"
import { CookieSetOptions } from "universal-cookie/cjs"

import { createCtx } from "@/contexts/Context"
import { COOKIE, URL } from "@/libs/constants"
import { UserInterface } from "@/libs/interfaces"

type PropsContextType = {
  authenticated: boolean
  route: boolean
  token: string
  user: UserInterface
  setUser: (user: UserInterface) => void
  setAuthenticated: (authenticated: boolean) => void
  setToken: (token: string) => void
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setCookie: (
    name: "token" | "user",
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    value: any,
    options?: CookieSetOptions
  ) => void
  onLogout: () => void
}

export const [useProps, CtxProvider] = createCtx<PropsContextType>()

export const PropsContext = createContext<PropsContextType | undefined>(
  undefined
)

export const PropsProvider = ({ children }: { children: JSX.Element }) => {
  const [route] = useState(
    parseInt(process.env.NEXT_PUBLIC_ADMIN ?? "") ? true : false
  )
  const [cookies, setCookie, removeCookie] = useCookies(["token", "user"])
  const [user, setUser] = useState<UserInterface>(
    cookies.user ? cookies.user : null
  )
  const [authenticated, setAuthenticated] = useState(
    cookies.token && cookies.user ? true : false
  )
  const [token, setToken] = useState(cookies.token ? cookies.token : "")
  const router = useRouter()

  useEffect(() => {
    onLoad()
  }, [])

  const onLoad = async () => {
    // if (token && (!authenticated || !accessToken)) {
    //   const result = await checkAuthentication(token.email as string, token.token as string)
    //   if (result && result.status) {
    //     setAdminUser(result.data)
    //     setAccessToken(result.data.accessToken)
    //     setTokenRefresh(result.data.refreshToken)
    //     setAuthenticated(true)
    //     setCookie("tokenRefresh", result.data.refreshToken, COOKIE)
    //     setCookie("accessToken", result.data.accessToken, COOKIE)
    //   } else {
    //     toast.error("Authentication failed")
    //   }
    // }
  }

  const onLogout = () => {
    setUser(null)
    setToken("")
    removeCookie("user", COOKIE)
    removeCookie("token", COOKIE)
    setAuthenticated(false)
    router.push(URL.LOGIN)
  }

  return (
    <>
      <CtxProvider
        value={{
          authenticated,
          route,
          token,
          user,
          setToken,
          setUser,
          setCookie,
          setAuthenticated,
          onLogout
        }}
      >
        {children}
      </CtxProvider>
    </>
  )
}

export default PropsProvider
