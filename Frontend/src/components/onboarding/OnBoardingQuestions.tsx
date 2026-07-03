import { isEmpty } from "lodash"
import React, { useCallback, useEffect, useState } from "react"
import { toast } from "react-toastify"

import AdminDropdown from "../admin/general/AdminDropdown"
import AdminInput from "../admin/general/AdminInput"
import ImageGallery from "../gallery/ImageGallery"

import OnboardingChapters from "@/components/onboarding/OnboardingChapters"
import OnboardingContent from "@/components/onboarding/OnboardingContent"
import Wrapper from "@/components/wrapper/Wrapper"

const OnboardingQuestions = ({
  question,
  submitAnswer
}) => {
  const [binary, setBinary] = useState(false)
  const [options, setOptions] = useState([])
  const [answer, setAnswer] = useState(null)
  const [isBMIRequired, setIsBMIRequired] = useState(false)
  const [unit, setUnit] = useState("")
  const [height, setHeight] = useState(null)
  const [weight, setWeight] = useState(null)

  useEffect(() => {
    setUnit(null)
    setHeight(null)
    setWeight(null)
    setAnswer(null)
    const arr = question.options
    const yesNo = arr.filter(
      (i) => i.toLowerCase() === "yes" || i.toLowerCase() === "no"
    )
    setOptions(arr)
    if (arr.length === 2 && yesNo.length > 1) {
      setBinary(true)
    } else {
      setBinary(false)
    }
  }, [question])

  useEffect(() => {
    if (question.title.toLowerCase() === "please fill your height and weight") {
      setIsBMIRequired(true)
    }
  }, [question])

  const onAnswer = useCallback((answer) => {
    setAnswer(answer)
  }, [])

  const onUnitChange = useCallback((unit) => {
    setUnit(unit)
  }, [])

  const onHeightChange = useCallback((answer) => {
    setHeight(answer)
  }, [])

  const onWeightChange = useCallback((answer) => {
    setWeight(answer)
  }, [])

  const onBinaryAnswer = (answer) => {
    submitAnswer(answer)
  }

  const onNextClick = () => {
    if (isBMIRequired) {
      if (!unit) {
        toast.error("please select measurement unit")
        return
      }
      if (!weight || !height) {
        toast.error("please fill out all the fields")
        return
      }
      let BMI = 0
      let category = ""
      let text = ""
      if (unit === "KG & Meters") {
        BMI = Number((weight / ((height * height) / 10000)).toFixed(2))
      } else {
        BMI = Number(((weight / (height * height)) * 703).toFixed(2))
      }
      if (BMI < 16.9) {
        category = "UnderWeight (Severe thinness)"
        text = "People who are underweight appear to be at higher risk for migraine"
      }
      if (BMI >= 16.0 && BMI < 16.9) {
        category = "UnderWeight (Moderate thinness)"
        text = "People who are underweight appear to be at higher risk for migraine"
      }
      if (BMI >= 17.0 && BMI < 18.4) {
        category = "UnderWeight (Mild thinness)"
        text = "People who are underweight appear to be at higher risk for migraine"
      }
      if (BMI >= 18.5 && BMI < 24.9) {
        category = "Normal range"
      }
      if (BMI >= 25.0 && BMI < 29.9) {
        category = "OverWeight (Pre-obese)"
        text = "People who are underweight appear to be at higher risk for migraine"
      }
      if (BMI >= 30.0 && BMI < 34.9) {
        category = "Obese (Class 1)"
        text = "People who are underweight appear to be at higher risk for migraine"
      }
      if (BMI >= 35.0 && BMI < 35.9) {
        text = "People who are underweight appear to be at higher risk for migraine"
        category = "Obese (Class 2)"
      }
      if (BMI >= 40.0) {
        category = "Obese (Class 3)"
        text = "People who are underweight appear to be at higher risk for migraine"
      }
      submitAnswer(
        JSON.stringify({
          unit: unit,
          height: height,
          weight: weight,
          BMI: BMI,
          category: category,
          text: text
        })
      )
    } else {
      if (!answer) {
        toast.error("please enter an answer")
        return
      }
      submitAnswer(answer)
    }
  }

  const getChapter = (sectionName) => {
    switch (sectionName) {
      case "Body":
        return 0
      case "Mind":
        return 1
      case "Exercise":
        return 2
      case "Nutrition":
        return 3
      default:
        return 3
    }
  }

  return (
    <>
      <OnboardingContent>
        <OnboardingChapters chapter={getChapter(question.sectionName)} />
        <>
          <div className="mb-30 w-full flex-grow">
            <div className="text-dark mt-16 w-full break-words text-32 font-bold leading-[100%] text-grey-dark-1 sm:text-42 md:text-56" dangerouslySetInnerHTML={{ __html: question.title }}>
            </div>
          </div>
          {(question.imageUrl) && !isEmpty(question.imageUrl) && (
            <ImageGallery imageUrls={question.imageUrl} />
          )}
          {question.description && (
             <div className="text-dark mt-16 w-full break-words text-32 font-bold leading-[100%] text-grey-dark-1 sm:text-42 md:text-56" dangerouslySetInnerHTML={{ __html: question.description }}>
             </div>
          )}
          {question.questionType === "User Enter" ? (
            <div className="flex w-full items-center justify-center gap-18 sm:w-auto sm:gap-30">
              {isBMIRequired ? (
                <div className="flex w-full flex-col items-center gap-20">
                  <>
                    <div className="w-full text-16 text-grey-med">
                      Select Measurement Units
                    </div>
                    <AdminDropdown
                      handler={onUnitChange}
                      options={["KG & Meters", "Pounds & inches"]}
                      value={unit}
                    />
                  </>
                  <div className="flex flex-row gap-20">
                    <AdminInput
                      handler={onHeightChange}
                      title={"Height"}
                      type="Number"
                      value={height}
                    />
                    <AdminInput
                      handler={onWeightChange}
                      title={"Weight"}
                      type="Number"
                      value={weight}
                    />
                  </div>
                </div>
              ) : (
                options.map((option) => (
                  <AdminInput
                    key={option}
                    handler={onAnswer}
                    title={option}
                    value={answer}
                  />
                ))
              )}
            </div>
          ) : (
            <div className="flex w-full justify-center">
              {binary ? (
                <div className="flex w-full items-center justify-center gap-18 sm:w-auto sm:gap-30">
                  {options.map((option) => (
                    <button
                      key={option}
                      className={`flex h-48 w-full max-w-full items-center justify-center rounded-8 text-16 font-semibold text-white sm:w-[156px] ${
                        option.toLocaleLowerCase() === "no"
                          ? "bg-red"
                          : "bg-blue"
                      }`}
                      onClick={() => onBinaryAnswer(option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="flex w-full flex-wrap items-center justify-between gap-10 sm:w-auto sm:justify-center sm:gap-30">
                  {options.map((option) => (
                    <button
                      key={option}
                      className={`flex h-40 max-w-full items-center justify-center rounded-8 border-1 px-14 text-14 sm:h-48 sm:px-18 sm:text-16 ${
                        answer === option
                          ? "border-blue bg-blue text-white"
                          : "border-grey-light bg-white text-grey-med"
                      }`}
                      onClick={() => onAnswer(option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
          <Wrapper open={!binary}>
            <div className="flex w-full justify-center">
              <button
                className={`h-56 w-full max-w-full cursor-pointer rounded-8 bg-blue text-16 font-semibold text-white sm:w-[368px]`}
                onClick={onNextClick}
              >
                Continue
              </button>
            </div>
          </Wrapper>
        </>
      </OnboardingContent>
    </>
  )
}


export default OnboardingQuestions
