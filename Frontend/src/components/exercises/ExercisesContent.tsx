import React from "react"
// import ScrollContainer from "react-indiana-drag-scroll"

import { ExerciseDayInterface } from "@/libs/interfaces"

const ExercisesContent = ({
  children
}: // days,
// dayActive,
// handler
{
  children: JSX.Element
  days?: ExerciseDayInterface[]
  dayActive: number
  handler: (day: number) => void
}) => {
  return (
    <>
      <div className="flex w-full justify-center sm:pb-30 xl:px-20">
        <div className="grid w-[680px] grid-cols-1 gap-20 sm:gap-30 md:gap-50">
          {/* <ScrollContainer className="w-full border-b-1 border-grey-light pb-20 xl:pb-24 ">
            <div className="flex w-max min-w-full grid-cols-7 gap-16 xl:grid xl:w-full">
              {days.map((day, key) => (
                <button
                  key={key}
                  className={`tr flex h-44 w-[83px] items-center justify-center rounded-8 border-1 px-16 xl:w-full xl:px-12 ${
                    day.planned ? "" : "opacity-40"
                  } ${
                    day.day === dayActive
                      ? "border-blue-dark bg-blue-dark text-white"
                      : "border-grey-light text-grey-dark"
                  }`}
                  disabled={!day.planned}
                  onClick={() => (day.planned ? handler(day.day) : null)}
                >
                  Day {day.day}
                </button>
              ))}
            </div>
          </ScrollContainer> */}
          {children}
        </div>
      </div>
    </>
  )
}

export default ExercisesContent
