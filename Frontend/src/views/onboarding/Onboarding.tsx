import { useRouter } from "next/router"
import React, { useCallback, useEffect, useState } from "react"
import { toast } from "react-toastify"

import OnboardingSlides from "@/components/onboarding/OnboardingSlides"
import OnboardingTop from "@/components/onboarding/OnboardingTop"
import WrapperPage from "@/components/wrapper/WrapperPage"
import { URL } from "@/libs/constants"
import { OptionInterface, SlideInterface } from "@/libs/interfaces"
import { slidesBody, slidesExercise, slidesMind, slidesNutrition } from "@/libs/slides"

const Onboarding = () => {
  const router = useRouter()

  const [chapter, setChapter] = useState(0)
  const [index, setIndex] = useState(0)

  const [slide, setSlide] = useState<SlideInterface>()
  const [slides] = useState<SlideInterface[][]>([slidesBody, slidesMind, slidesExercise, slidesNutrition])

  const [answer, setAnswer] = useState<OptionInterface>()
  const [answers, setAnswers] = useState<OptionInterface[][]>([[], [], [], []])

  const [past, setPast] = useState<number[]>([101])
  const [done, setDone] = useState(false)

  const [next, setNext] = useState(false)
  const [skip, setSkip] = useState(0)

  useEffect(() => {
    if (chapter < slides.length && index < slides[chapter].length) {
      setSlide(slides[chapter][index])
    }
  }, [chapter, index])

  useEffect(() => {
    const newIndex = (chapter + 1) * 100 + index + 1

    if (!past.includes(newIndex)) {
      setPast([...past, newIndex])
    }
  }, [slide])

  useEffect(() => {
    if (next && answer) {
      setNext(false)

      onNextSlide()
    }
  }, [next, answer])

  const onNextSlide = () => {
    if (!answer) {
      toast.error("Please select an option")
      return
    }

    const newAnswers = [...answers]
    newAnswers[chapter][index] = answer
    setAnswers(newAnswers)
    setAnswer(undefined)

    if (skip && skip > 0 && skip < slides[chapter].length && answer.value === "no") {
      setIndex(skip)
    } else if (index < slides[chapter].length - 1) {
      setIndex(index + 1)
    } else if (chapter < slides.length - 1) {
      setChapter(chapter + 1)
      setIndex(0)
    } else {
      setDone(true)
      setChapter(chapter + 1)
    }

    setSkip(0)
  }

  const onPreviousSlide = useCallback(() => {
    if (past.length > 1) {
      const last = past[past.length - 2]
      const lastChapter = Math.floor(last / 100) - 1
      const lastIndex = (last % 100) - 1

      setChapter(lastChapter)
      setIndex(lastIndex)

      const newHistory = [...past]
      newHistory.pop()
      setPast(newHistory)
    } else {
      router.push(URL.HOME)
    }
  }, [])

  return (
    <>
      <WrapperPage>
        <div className="flex h-full w-full flex-col gap-30 sm:gap-40 md:gap-60">
          <OnboardingTop handler={onPreviousSlide} />
          {slide ? (
            <OnboardingSlides
              answer={answer}
              chapter={chapter}
              done={done}
              setAnswer={setAnswer}
              setNext={setNext}
              setSkip={setSkip}
              slide={slide}
            />
          ) : (
            ""
          )}
        </div>
      </WrapperPage>
    </>
  )
}

export default Onboarding
