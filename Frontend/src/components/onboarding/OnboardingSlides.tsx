import React, { useEffect, useState } from "react"

import OnboardingChapters from "@/components/onboarding/OnboardingChapters"
import OnboardingContent from "@/components/onboarding/OnboardingContent"
import OnboardingDone from "@/components/onboarding/OnboardingDone"
import Wrapper from "@/components/wrapper/Wrapper"
import { OptionInterface, SlideInterface } from "@/libs/interfaces"

const OnboardingSlides = ({
  answer,
  chapter,
  slide,
  done,
  setAnswer,
  setSkip,
  setNext
}: {
  answer?: OptionInterface
  chapter: number
  slide: SlideInterface
  done: boolean
  setAnswer: (answer: OptionInterface) => void
  setSkip: (skip: number) => void
  setNext: (next: boolean) => void
}) => {
  const [binary, setBinary] = useState(false)

  const onAnswer = (answer: OptionInterface) => {
    setAnswer(answer)

    if (slide.skip) {
      setSkip(slide.skip)
    }
  }

  const onBinaryAnswer = (answer: OptionInterface) => {
    setNext(true)

    onAnswer(answer)
  }

  useEffect(() => {
    const binary =
      slide.options.find((option) => option.value === "yes") && slide.options.find((option) => option.value === "no")
    setBinary(binary ? true : false)
  }, [slide])

  return (
    <>
      <OnboardingContent>
        <OnboardingChapters chapter={chapter} />
        {done ? (
          <OnboardingDone />
        ) : (
          <>
            <div className="mb-30 w-full flex-grow">
              <div className="mb-16 w-full text-12 text-grey-med sm:text-14">
                <span className="text-12 font-bold text-blue sm:text-14">
                  {slide.index + 1 < 10 ? <>0{slide.index + 1}</> : slide.index + 1}
                </span>{" "}
                {slide.section}
              </div>
              {slide.subquestion ? (
                <div className="text-dark mb-16 w-full text-32 font-bold leading-[100%] text-grey-med-2">
                  {slide.subquestion}
                </div>
              ) : (
                ""
              )}
              {slide.subtext ? <div className="mt-16 mb-16 w-full text-16 text-grey-med">{slide.subtext}</div> : ""}
              <div className="text-dark w-full break-words text-32 font-bold leading-[100%] text-grey-dark-1 sm:text-42 md:text-56">
                {slide.question}
              </div>
              {slide.explaination ? <div className="mt-16 w-full text-14 text-grey-med">{slide.explaination}</div> : ""}
            </div>
            <div className="flex w-full justify-center">
              {binary ? (
                <div className="flex w-full items-center justify-center gap-18 sm:w-auto sm:gap-30">
                  {slide.options.map((option: OptionInterface) => (
                    <button
                      key={option.value}
                      className={`flex h-48 w-full max-w-full items-center justify-center rounded-8 text-16 font-semibold text-white sm:w-[156px] ${
                        option.value === "no" ? "bg-red" : "bg-blue"
                      }`}
                      onClick={() => onBinaryAnswer(option)}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="flex w-full flex-wrap items-center justify-between gap-10 sm:w-auto sm:justify-center sm:gap-30">
                  {slide.options.map((option: OptionInterface) => (
                    <button
                      key={option.value}
                      className={`flex h-40 max-w-full items-center justify-center rounded-8 border-1 px-14 text-14 sm:h-48 sm:px-18 sm:text-16 ${
                        answer === option
                          ? "border-blue bg-blue text-white"
                          : "border-grey-light bg-white text-grey-med"
                      }`}
                      onClick={() => onAnswer(option)}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <Wrapper open={!binary}>
              <div className="flex w-full justify-center">
                <button
                  className={`h-56 w-full max-w-full rounded-8 bg-blue text-16 font-semibold text-white sm:w-[368px] ${
                    !answer ? "cursor-not-allowed" : "cursor-pointer"
                  }`}
                  disabled={!answer}
                  onClick={() => setNext(true)}
                >
                  Continue
                </button>
              </div>
            </Wrapper>
          </>
        )}
      </OnboardingContent>
    </>
  )
}

export default OnboardingSlides
