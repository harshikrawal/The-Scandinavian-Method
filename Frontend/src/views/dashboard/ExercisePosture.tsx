import { useRouter } from "next/router"
import React, { useEffect, useState } from "react"

import {
  markAsComplete,
  postureExercisesForUser
} from "@/api/endPoint/exercise"
import ExercisesContent from "@/components/exercises/ExercisesContent"
import ExercisesDay from "@/components/exercises/ExercisesDay"
import Nav from "@/components/nav/Nav"
import WrapperDashboard from "@/components/wrapper/WrapperDashboard"
import { useProps } from "@/contexts/PropsContext"
import { URL } from "@/libs/constants"
import { LinkInterface } from "@/libs/interfaces"

const ExercisePosture = () => {
  const { token } = useProps()
  const { day } = useRouter().query
  const [dayActive, setDayActive] = useState<number>(1)
  const [idForMarkDone, setIdForMarkDone] = useState<string>("")
  const [markAsDoneData, setMarkAsDoneData] = useState()
  const [exercises, setExercises] = useState([])
  const exerciseType = "postural"

  const [toggles] = useState<LinkInterface[]>([
    { title: "Information", link: URL.DASHBOARD.EXERCISES.INFORMATION },
    { title: "General", link: URL.DASHBOARD.EXERCISES.GENERAL },
    { title: "Posture", link: URL.DASHBOARD.EXERCISES.POSTURAL }
  ])

  useEffect(() => {
    getPostureExercises()
  }, [markAsDoneData])

  const funForMarkAsDone = async (val) => {
    setMarkAsDoneData(val)
    const result = await markAsComplete(token, idForMarkDone, val?.weekId, val, exerciseType)
    if (result && result.status) {
      setMarkAsDoneData(result?.data)
    }
  }

  const getPostureExercises = async () => {
    const result = await postureExercisesForUser(token)
    if (result && result.status) {
      setIdForMarkDone(result?.data?._id)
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

  return (
    <>
      <Nav cols={toggles.length} title={"Exercise"} toggles={toggles} />
      <WrapperDashboard>
        <ExercisesContent
          dayActive={dayActive}
          // days={days}
          handler={setDayActive}
        >
          <div className="flex w-full justify-center">
            <div className="grid w-[500px] grid-cols-1 gap-40 sm:gap-50 md:gap-60">
              <div className="w-full text-left text-24 font-bold text-grey-dark sm:text-32 md:text-40 xl:text-center">
                Catch-ups
              </div>
              <div className="grid w-[500px] max-w-full grid-cols-1 gap-16 sm:gap-24">
                {/* {posturalExercise &&
                  posturalExercise?.map((data) => (
                    <> */}
                {/* <StressBox title={`Week ${data.week}`}> */}
                <ExercisesDay
                  data={day ? [exercises[Number(day) - 1]] : exercises}
                  exerciseType={exerciseType}
                  setMarkAsDonePayload={(val) => funForMarkAsDone(val)}
                />
                {/* </StressBox> */}
                {/* </>
                  ))} */}
              </div>
            </div>
          </div>
        </ExercisesContent>
      </WrapperDashboard>
    </>
  )
}

export default ExercisePosture
