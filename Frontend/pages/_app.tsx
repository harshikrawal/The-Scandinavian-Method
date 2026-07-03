import { AppProps } from "next/app"
import Head from "next/head"
import Router from "next/router"
import React, { useEffect, useState } from "react"
import { CookiesProvider } from "react-cookie"
import Modal from 'react-modal' // Import Modal from react-modal
import { ToastContainer } from "react-toastify"

import Layout from "@/components/wrapper/Layout"
import { PropsProvider } from "@/contexts/PropsContext"
import "@/styles/base/base.css"
import "@/styles/base/global.css"
import "@/styles/base/globals.css"
import "@/styles/base/theme.css"
import "@/styles/css/fonts.css"
import "react-toastify/dist/ReactToastify.css"
import Loader from "@/src/views/Loader"
import "@stripe/stripe-js"

// Set the app element for react-modal
Modal.setAppElement('#__next')

const App = ({ Component, pageProps }: AppProps) => {
  const [isLoader, setIsLoader] = useState<boolean>(false)

  useEffect(() => {
    Router.events.on("routeChangeStart", () => {
      setIsLoader(true)
    })
    Router.events.on("routeChangeComplete", () => {
      setIsLoader(false)
    })

    return () => {
      Router.events.off("routeChangeStart", () => {
        setIsLoader(true)
      })
      Router.events.off("routeChangeComplete", () => {
        setIsLoader(false)
      })
    }
  }, [])

  return (
    <>
      <Head>
        <meta charSet="utf-8" />
        <meta
          content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=0, viewport-fit=cover"
          name="viewport"
        />
        <meta content="#000000" name="theme-color" />
        <meta content="The Scandivian Method" name="description" />

        <meta content="The Scandivian Method" property="og:title" />
        <meta content="The Scandivian Method" property="og:description" />
        <meta content="" property="og:image" />
        <meta content="The Scandivian Method" property="og:site_name" />

        <meta content="The Scandivian Method" name="twitter:title" />
        <meta content="The Scandivian Method" name="twitter:description" />
        <meta content="" name="twitter:image" />
        <meta content="summary_large_image" name="twitter:card" />

        <meta content="0F13FDC1F856EEC11AEF1C1A0D9B8328" name="msvalidate.01" />
      </Head>
      <CookiesProvider>
        <PropsProvider>
          <Layout>{isLoader ? <Loader /> : <Component {...pageProps} />}</Layout>
        </PropsProvider>
      </CookiesProvider>
      <ToastContainer
        autoClose={5000}
        className="z-50"
        hideProgressBar={false}
        newestOnTop={false}
        position="bottom-right"
        rtl={false}
        closeOnClick
        draggable
        pauseOnFocusLoss
        pauseOnHover
      />
    </>
  )
}

export default App
