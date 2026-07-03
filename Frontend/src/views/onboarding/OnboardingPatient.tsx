import { useRouter } from "next/router"
import React, { useCallback, useEffect, useState } from "react"

import Loader from "../Loader"

import {
  retrieveFirstQuestion,
  submitAnswer
} from "@/api/endPoint/questionAnswers"
import OnboardingContent from "@/components/onboarding/OnboardingContent"
import OnboardingQuestions from "@/components/onboarding/OnBoardingQuestions"
import OnboardingTop from "@/components/onboarding/OnboardingTop"
import WrapperPage from "@/components/wrapper/WrapperPage"
import { useProps } from "@/contexts/PropsContext"
import { URL } from "@/libs/constants"
import { QuestionInterface } from "@/libs/interfaces"
import Questionnaire from "@/public/img/questionnaire.svg"

const OnboardingPatient = () => {
  const router = useRouter()
  const { token } = useProps()

  const [loading, setLoading] = useState<boolean>(false)

  const [question, setQuestion] = useState<QuestionInterface>()

  useEffect(() => {
    onLoad()
  }, [])

  const onLoad = async () => {
    setLoading(true)
    const result = await retrieveFirstQuestion(token)
    if (result && result.status) {
      setQuestion(result.data)
    }
    setLoading(false)
  }

  const onSubmitAnswer = useCallback(
    async (answer) => {
      setLoading(true)
      const formData = new FormData()
      formData.append("answer", answer)
      const result = await submitAnswer(question._id, formData, token)
      if (result && result.status && result.data?.nextQuestion) {
        setQuestion(result.data.nextQuestion)
      }
      if (result && result?.message === "Success") {
        router.push(URL.ONBOARDING.THANKYOU)
      }
      setLoading(false)
    },
    [question]
  )

  const onPreviousSlide = useCallback(() => {
    router.push(URL.HOME)
  }, [])

  return (
    <>
      <WrapperPage>
        <div className="flex h-full w-full flex-col gap-30 sm:gap-40 md:gap-60">
          <OnboardingTop handler={onPreviousSlide} />
          {loading ? (
            <Loader />
          ) : (
            <>
              {question ? (
                <OnboardingQuestions
                  question={question}
                  submitAnswer={onSubmitAnswer}
                />
              ) : (
                <OnboardingContent>
                  <div className="flex h-full w-full flex-col items-center justify-center gap-16 px-20 text-gray-600">
                    <Questionnaire className="w-screen md:w-auto" />
                    <div className="mt-40 text-32 font-bold">
                      No questions found
                    </div>
                  </div>
                </OnboardingContent>
              )}
            </>
          )}
        </div>
      </WrapperPage>
    </>
  )
}

export default OnboardingPatient
