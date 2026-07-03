import React, { useState } from "react"
import { MdCheck } from "react-icons/md"

import Wrapper from "@/components/wrapper/Wrapper"
import { ChapterInterface } from "@/libs/interfaces"
import IconBody from "@/public/img/body.svg"
import IconExercise from "@/public/img/exercise.svg"
import IconMind from "@/public/img/mind.svg"
import IconNutrition from "@/public/img/nutrition.svg"

const OnboardingChapters = ({ chapter }: { chapter: number }) => {
  const [chapters] = useState<ChapterInterface[]>([
    {
      title: "Body",
      icon: <IconBody className="w-14 fill-current" />
    },
    {
      title: "Mind",
      icon: <IconMind className="w-14 fill-current" />
    },
    {
      title: "Exercise",
      icon: <IconExercise className="w-14 fill-current" />
    },
    {
      title: "Nutrition",
      icon: <IconNutrition className="w-14 fill-current" />
    }
  ])

  return (
    <>
      <div className="mb-20 flex w-full justify-center">
        <div className="relative flex w-[650px] items-center justify-between">
          <div className="absolute top-15 left-0 h-2 w-full p-2">
            <div className="absolute top-0 left-0 h-full w-full bg-grey-light"></div>
            <div
              className="absolute top-0 left-0 h-full bg-blue-light"
              style={{ width: `${Math.min((chapter * 100) / 3, 100)}%` }}
            ></div>
          </div>
          {chapters.map((entry: ChapterInterface, key: number) => (
            <div key={key} className="relative w-32">
              <div
                className={`flex h-32 w-32 items-center justify-center rounded-full ${
                  chapter >= key ? (chapter === key ? "bg-blue" : "bg-blue-light") : "bg-grey-light"
                }`}
              >
                <div className={`h-14 w-14 ${chapter >= key ? "first:text-white" : "first:text-grey-med-2"}`}>
                  {chapter <= key ? entry.icon : <MdCheck className="text-14 text-white" />}
                </div>
              </div>
              <Wrapper open={chapter === key}>
                <div className="absolute top-34 left-[50%] w-auto translate-x-[-50%] transform text-14 text-blue">
                  {entry.title}
                </div>
              </Wrapper>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default OnboardingChapters
