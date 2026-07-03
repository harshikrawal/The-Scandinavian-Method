import React, { useEffect, useState } from "react"

import Loader from "../Loader"

import { retrieveExerciseInformation } from "@/api/endPoint/exerciseInformation"
import Nav from "@/components/nav/Nav"
import WrapperDashboard from "@/components/wrapper/WrapperDashboard"
import { useProps } from "@/contexts/PropsContext"
import { URL } from "@/libs/constants"
import { LinkInterface } from "@/libs/interfaces"

const ExerciseInformation = () => {
  const { token } = useProps()

  const [loading, setLoading] = useState<boolean>(false)
  const [information, setInformation] = useState("")

  const [toggles] = useState<LinkInterface[]>([
    { title: "Information", link: URL.DASHBOARD.EXERCISES.INFORMATION },
    { title: "General", link: URL.DASHBOARD.EXERCISES.GENERAL },
    { title: "Posture", link: URL.DASHBOARD.EXERCISES.POSTURAL }
  ])

  useEffect(() => {
    onLoad()
  }, [])

  const onLoad = async () => {
    setLoading(true)
    const result = await retrieveExerciseInformation(token)
    if (result && result.status) {
      setInformation(result.data?.information || "")
    }
    setLoading(false)
  }

  return (
    <>
      <Nav cols={toggles.length} title={"Exercises information"} toggles={toggles} />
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

export default ExerciseInformation
