import React, { useEffect, useState } from "react"

import Loader from "../Loader"

import { retrieveNutritionInformation } from "@/api/endPoint/nutritionInformation"
import Nav from "@/components/nav/Nav"
import WrapperDashboard from "@/components/wrapper/WrapperDashboard"
import { useProps } from "@/contexts/PropsContext"
import { URL } from "@/libs/constants"
import { LinkInterface } from "@/libs/interfaces"

const NutritionInformation = () => {
  const { token } = useProps()

  const [loading, setLoading] = useState<boolean>(false)
  const [information, setInformation] = useState("")

  const [toggles] = useState<LinkInterface[]>([
    { title: "Examples", link: URL.DASHBOARD.NUTRITION.EXAMPLES },
    { title: "Information", link: URL.DASHBOARD.NUTRITION.INFORMATION }
  ])

  useEffect(() => {
    onLoad()
  }, [])

  const onLoad = async () => {
    setLoading(true)
    const result = await retrieveNutritionInformation(token)
    if (result && result.status) {
      setInformation(result.data?.information || "")
    }
    setLoading(false)
  }

  return (
    <>
      <Nav title={"Nutrition"} toggles={toggles} />
      <WrapperDashboard>
        {loading ? (
          <Loader />
        ) : (
          // <div className="grid w-full grid-cols-1 gap-32 sm:gap-48 sm:p-10 md:p-20">{information}</div>
          <div
            className="stressInfoTable grid w-full grid-cols-1 gap-32 sm:gap-48 sm:p-10 md:p-20"
            dangerouslySetInnerHTML={{ __html: information }}
          />
        )}
      </WrapperDashboard>
    </>
  )
}

export default NutritionInformation
