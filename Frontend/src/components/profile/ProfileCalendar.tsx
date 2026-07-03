/* eslint-disable semi */
/* eslint-disable no-trailing-spaces */
import { useRouter } from "next/router"
import React, { useState, useEffect } from "react"

import { programExercisesForUser } from "@/api/endPoint/exercise"
import ProfileDropdown from "@/components/profile/ProfileDropdown"
import { useProps } from "@/contexts/PropsContext"
import { URL } from "@/libs/constants"
import { ExerciseTemplateInterface } from "@/libs/interfaces"

const ProfileCalendar = () => {
  const [stage, setStage] = useState<string>("Stage 1")
  const router = useRouter()
  const [tempArr, setTempArr] = useState<ExerciseTemplateInterface[]>([])
  const [stages] = useState(["Stage 1", "Stage 2", "Stage 3"])
  const { token } = useProps()
  let count: number
  const [currentExerciseCount, setCurrentExerciseCount] = useState<number>(0)

  useEffect(() => {
    (async function fetchExercises() {
      try {
        const result = await programExercisesForUser(token)
        if (result && result.status) {
          let generalSlice, posturalSlice
          count = 0

          if (stage === "Stage 1") {
            generalSlice = result.data.templateForGeneral.slice(0, 4)
            posturalSlice = result.data.templateForPostural.slice(0, 4)
          } else if (stage === "Stage 2") {
            generalSlice = result.data.templateForGeneral.slice(4, 8)
            posturalSlice = result.data.templateForPostural.slice(4, 8)
            count = 28
          } else if (stage === "Stage 3") {
            generalSlice = result.data.templateForGeneral.slice(8, 12)
            posturalSlice = result.data.templateForPostural.slice(8, 12)
            count = 56
          }

          const generalExercises = generalSlice.flatMap((val) =>
            val.Exercises.map((one) => {
              count += 1
              return {
                ...one,
                dayCount: count,
                dayDone: one.exercise.every((ex) => ex.isComplete),
                restDay: one.exercise.length === 0,
              }
            })
          )

          count = (stage === "Stage 1") ? 0 : (stage === "Stage 2") ? 28 : 56
          
          const posturalExercises = posturalSlice.flatMap((val) =>
            val.Exercises.map((one) => {
              count += 1
              return {
                ...one,
                dayCount: count,
                dayDone: one.exercise.every((ex) => ex.isComplete),
                restDay: one.exercise.length === 0,
              }
            })
          )

          const combinedExercises = generalExercises.map((genEx) => {
            const postEx = posturalExercises.find(postEx => postEx.dayCount === genEx.dayCount) || {}
            return {
              dayCount: genEx.dayCount,
              dayDone: genEx.dayDone && postEx.dayDone,
              restDay: genEx.restDay && postEx.restDay,
            }
          })

          setTempArr(combinedExercises)
        }
      } catch (error) {
        console.error(error)
      }
    })()
  }, [stage])

  useEffect(() => {
    const completedExercises = tempArr.filter((exercise) => exercise.dayDone)
    setCurrentExerciseCount(completedExercises.length)
  }, [tempArr])

  return (
    <>
      <ProfileDropdown handler={setStage} options={stages} value={stage} />
      <div className="grid w-full grid-cols-7 gap-12 sm:gap-20">
        {tempArr.map((day, index: number) => (
          <div
            key={index + 1}
            className="relative w-full cursor-pointer pt-[100%]"
          >
            <div
              className={`tr absolute top-0 left-0 flex h-full w-full items-center justify-center rounded-full border-2 text-14 ${
                day.dayDone && !day.restDay
                  ? "border-grey-med bg-grey-med text-white"
                  : currentExerciseCount === day.dayCount - 1
                  ? "border-blue-dark bg-white text-grey-med"
                  : "bg-white text-grey-med"
              } ${day.restDay ? "border-grey-med bg-grey-med text-white" : ""}`}
              onClick={() =>
                router.push(
                  `${URL.DASHBOARD.EXERCISES.GENERAL_AND_POSTURAL}?day=${day.dayCount}`
                )
              }
            >
              {day.dayCount}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default ProfileCalendar
