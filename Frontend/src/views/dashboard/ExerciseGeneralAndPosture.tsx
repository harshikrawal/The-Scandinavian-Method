/* eslint-disable no-multi-spaces */
/* eslint-disable import/order */
/* eslint-disable semi */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable no-trailing-spaces */
import { useRouter } from "next/router"
import React, { useEffect, useState } from "react"

import {
  generalAndPostureExerciseForUser,
  markAsComplete
} from "@/api/endPoint/exercise"
import ExercisesContent from "@/components/exercises/ExercisesContent"
import ExercisesDay from "@/components/exercises/ExercisesDay"
import Nav from "@/components/nav/Nav"
import WrapperDashboard from "@/components/wrapper/WrapperDashboard"
import { useProps } from "@/contexts/PropsContext"
import { URL } from "@/libs/constants"
import { LinkInterface } from "@/libs/interfaces"
import ProgressBar from "@/components/exercises/ProgressBar"


const ExerciseGeneralAndPosture = () => {
  const { token } = useProps()
  const { day } = useRouter().query

  const [dayActive, setDayActive] = useState<number>(1)
  const [idForMarkDone, setIdForMarkDone] = useState<string>("")
  const [markAsDoneData, setMarkAsDoneData] = useState<any>()
  const [generalExercises, setGeneralExercises] = useState<any[]>([])
  const [posturalExercises, setPosturalExercises] = useState<any[]>([])
  const [progress, setProgress] = useState<number>(0)

  const [toggles] = useState<LinkInterface[]>([
    { title: "Information", link: URL.DASHBOARD.EXERCISES.INFORMATION },
    { title: "General", link: URL.DASHBOARD.EXERCISES.GENERAL },
    { title: "Posture", link: URL.DASHBOARD.EXERCISES.POSTURAL }
  ])

  useEffect(() => {
    getExercises()
  }, [markAsDoneData])

  useEffect(() => {
    calculateProgress()
  }, [generalExercises, posturalExercises])

  const getExercises = async () => {
    const result = await generalAndPostureExerciseForUser(token)
    setIdForMarkDone(result?.data?._id)
    if (result && result.status) {
      if (result?.data?.templateForGeneral) {
        const newGeneralExercises = []
        result.data.templateForGeneral.forEach((template: any) => {
          template?.Exercises?.forEach((exercise: any) => {
            newGeneralExercises.push({ ...exercise, weekId: template?._id })
          })
        })
        setGeneralExercises(newGeneralExercises)
      }

      if (result?.data?.templateForPostural) {
        const newPosturalExercises = []
        result.data.templateForPostural.forEach((template: any) => {
          template?.Exercises?.forEach((exercise: any) => {
            newPosturalExercises.push({ ...exercise, weekId: template?._id })
          })
        })
        setPosturalExercises(newPosturalExercises)
      }
    }
  }

  const funForMarkAsDone = async (val: any) => {
    setMarkAsDoneData(val)

    const result = await markAsComplete(token, idForMarkDone, val.weekId, val, val.exerciseType)

    if (result && result.status) {
      setMarkAsDoneData(result?.data)
    }
  }

  const calculateProgress = () => {
    const totalGeneralExercises = generalExercises.reduce((acc, template) => {
      if (template && template.exercise) {
        return acc + template.exercise.length;
      } else {
        return acc;
      }
    }, 0);


    // console.log("totalGeneralExercises --", totalGeneralExercises);

    const completedGeneralExercises = generalExercises.reduce((acc, template) => {
      if (template && template.exercise) {
        return acc + template.exercise.filter(ex => ex.isComplete).length;
      } else {
        return acc;
      }
    }, 0);

    const totalPosturalExercises = posturalExercises.reduce((acc, template) => {
      if (template && template.exercise) {
        return acc + template.exercise.length;
      } else {
        return acc;
      }
    }, 0);
    const completedPosturalExercises = posturalExercises.reduce((acc, template) => {
      if (template && template.exercises) {
        return acc + template.exercise.filter(ex => ex.isComplete).length;
      } else {
        return acc;
      }
    }, 0);

    const totalExercises = totalGeneralExercises + totalPosturalExercises;
    const completedExercises = completedGeneralExercises + completedPosturalExercises;

    const progress = totalExercises > 0 ? (completedExercises / totalExercises) * 100 : 0;
    setProgress(progress);
  };

  return (
    <>
      <Nav cols={toggles.length} title={"Exercise"} toggles={toggles} />
      <WrapperDashboard>
        <ExercisesContent dayActive={dayActive} handler={setDayActive}>
          <div className="flex w-full justify-center">
            <div className="w-[500px] max-w-full">
              <div className="w-full text-16 text-grey-dark">
                <div className="mb-18 w-full text-left text-24 font-bold text-grey-dark sm:text-32 md:text-40 xl:text-center">
                  Completed Exercise
                </div>

                <ProgressBar progress={progress} />
                <div className="grid w-[500px] max-w-full grid-cols-1 gap-16 sm:gap-24">
                  <div className="mb-10 mt-28">
                    <h2 className="text-2xl font-semibold">General Exercises</h2>
                    <ExercisesDay
                      data={day ? [generalExercises[Number(day) - 1]] : generalExercises}
                      exerciseType="General"
                      setMarkAsDonePayload={(val) => funForMarkAsDone(val)}
                    />
                  </div>
                  <div className="mb-10">
                    <h2 className="text-2xl font-semibold">Postural Exercises</h2>
                    <ExercisesDay
                      data={day ? [posturalExercises[Number(day) - 1]] : posturalExercises}
                      exerciseType="Postural"
                      setMarkAsDonePayload={(val) => funForMarkAsDone(val)}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ExercisesContent>
      </WrapperDashboard>
    </>
  )
}

export default ExerciseGeneralAndPosture
