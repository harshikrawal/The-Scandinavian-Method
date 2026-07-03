/* eslint-disable no-multi-spaces */
/* eslint-disable import/order */
/* eslint-disable semi */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable no-trailing-spaces */
import { useRouter } from "next/router"
import React, { useEffect, useState } from "react"

import {
  generalExercisesForUser,
  markAsComplete
} from "@/api/endPoint/exercise"
import ExercisesContent from "@/components/exercises/ExercisesContent"
import ExercisesDay from "@/components/exercises/ExercisesDay"
import Nav from "@/components/nav/Nav"
import WrapperDashboard from "@/components/wrapper/WrapperDashboard"
import { useProps } from "@/contexts/PropsContext"
import { URL } from "@/libs/constants"
import { LinkInterface } from "@/libs/interfaces"

const ExerciseGeneral = () => {
  const { token } = useProps()
  const { day } = useRouter().query

  const [dayActive, setDayActive] = useState<number>(1)

  const [idForMarkDone, setIdForMarkDone] = useState<string>("")
  const [markAsDoneData, setMarkAsDoneData] = useState()
  const [exercises, setExercises] = useState([])
  const exerciseType = "General"

  const [toggles] = useState<LinkInterface[]>([
    { title: "Information", link: URL.DASHBOARD.EXERCISES.INFORMATION },
    { title: "General", link: URL.DASHBOARD.EXERCISES.GENERAL },
    { title: "Posture", link: URL.DASHBOARD.EXERCISES.POSTURAL }
  ])

  useEffect(() => {
    getGeneralExercises()
  }, [markAsDoneData])

  const getGeneralExercises = async () => {
    const result = await generalExercisesForUser(token)
    setIdForMarkDone(result?.data?._id)
    if (result && result.status) {
      if (result?.data?.templates) {
        const newExercises = []
        result.data.templates.forEach((template) => {
          template?.Exercises?.forEach((exercise) => {
            newExercises.push({ ...exercise, weekId: template?._id })
          })
        })
        setExercises(newExercises)
      }
    }
  }

  const funForMarkAsDone = async (val) => {
    setMarkAsDoneData(val)

    const result = await markAsComplete(token, idForMarkDone, val.weekId, val, exerciseType)

    if (result && result.status) {
      setMarkAsDoneData(result?.data)
    }
  }

  return (
    <>
      <Nav cols={toggles.length} title={"Exercise"} toggles={toggles} />
      <WrapperDashboard>
        <ExercisesContent dayActive={dayActive} handler={setDayActive}>
          <div className="flex w-full justify-center">
            <div className="w-[500px] max-w-full">
              <div className="w-full text-16 text-grey-dark">
                {/* Take a leisurely walk on as flat a surface as possible. Walk for
                30 minutes. */}
                <div className="mb-18 w-full text-left text-24 font-bold text-grey-dark sm:text-32 md:text-40 xl:text-center">
                  General Exercise
                </div>
                <div className="grid w-[500px] max-w-full grid-cols-1 gap-16 sm:gap-24">
                  <ExercisesDay
                    data={day ? [exercises[Number(day) - 1]] : exercises}
                    exerciseType={exerciseType}
                    setMarkAsDonePayload={(val) => funForMarkAsDone(val)}
                  />
                </div>
              </div>
            </div>
          </div>
        </ExercisesContent>
      </WrapperDashboard>
    </>
  )
}

export default ExerciseGeneral
