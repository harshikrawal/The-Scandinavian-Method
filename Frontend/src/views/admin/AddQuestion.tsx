/* eslint-disable space-before-blocks */
/* eslint-disable semi */
/* eslint-disable no-trailing-spaces */
import _ from "lodash";
import React, { useCallback, useEffect, useState } from "react"
import { HiPlusCircle } from "react-icons/hi"
import { RiDeleteBin6Line } from "react-icons/ri"
import { toast } from "react-toastify"

import { updateQuestionnaire } from "@/api/endPoint/questionAnswers"
import {
  createQuestionnaire,
  exerciseListByTagId,
  exercisesByTitle
} from "@/api/endPoint/questionnaire"
import AdminCheckbox from "@/components/admin/general/AdminCheckbox"
import AdminDropdown from "@/components/admin/general/AdminDropdown"
import AdminDropdownMultieSelect from "@/components/admin/general/AdminDropdownMultieSelect"
import AdminDropdownWithSearch from "@/components/admin/general/AdminDropdownWithSearch"
import AdminImageUpload from "@/components/admin/general/AdminImageUpload"
import AdminInput from "@/components/admin/general/AdminInput"
import AdminTextArea from "@/components/admin/general/AdminTextArea"
import AdminTextEditor from "@/components/admin/general/AdminTextEditor"
import { useProps } from "@/contexts/PropsContext"
import {
  ConditionInterface,
  QuestionInterface,
  QuestionListInterface
} from "@/libs/interfaces"

const AddQuestion = ({
  allQuestion,
  setAddQuestion,
  handleUpdate,
  categoryList,
  questionTypeList,
  question,
  setQuestion,
  setQuestionId
}: {
  allQuestion: QuestionListInterface[]
  categoryList: string[]
  questionTypeList: string[]
  setAddQuestion: (addQuestion: boolean) => void
  handleUpdate: () => void
  question: QuestionInterface
  setQuestion: (question: null) => void
  setQuestionId: (question: null) => void
}) => {
  const { token } = useProps()

  const [category, setCategory] = useState(question ? question.sectionName : "")
  const [questionType, setQuestionType] = useState(
    question ? question.questionType : ""
  )
  const [title, setTitle] = useState(question ? question.title : "")
  const [desc, setDesc] = useState(question ? question.description : "")
  const [options, setOptions] = useState<string[]>(
    question ? question.options : [""]
  )


  const [isImage, setIsImage] = useState(
    question && question?.imageUrl ? true : false
  )

  useEffect(() => {
    if (_.isArray(question?.imageUrl) || !_.isEmpty(question?.imageUrl)) {
      console.log("url ", question.imageUrl);
      setIsImage(false);
    }
  }, [question]);

  // const [image, setImage] = useState<File>()
  const [images, setImages] = useState<File[]>([]);
  const [imageURLs, setImageURLs] = useState([])
  // const [imageURL, setImageURL] = useState(question ? question.imageUrl : "")

  const [conditionalLogic, setConditionalLogic] = useState<
    ConditionInterface[]
  >(question && question.queryBlock.length !== 0 ? question.queryBlock : [])

  const [ifOptions, setIfOptions] = useState<string[]>([])
  const [then] = useState<string[]>(["Jump"])

  const questions = allQuestion.filter((i) => i._id !== question?._id)

  const [exerciseOptionList] = useState(["General", "Postural"])
  const [exerciseTypeList] = useState(["Random", "Manual"])
  const [exerciseTagList, setExerciseTagList] =
    useState<QuestionListInterface>()
  const [exerciseList, setExerciseList] = useState<QuestionListInterface>()

  const getExercisesByTitle = async (title: string) => {
    const result = await exercisesByTitle(title, token)
    if (result && result?.status) {
      setExerciseTagList(result.data)
    }
  }

  const getExerciseListByTagId = async (title: string) => {
    const result = await exerciseListByTagId(title, token)
    if (result && result?.status) {
      setExerciseList(result.data)
    }
  }

  useEffect(() => {
    const usedOptions = conditionalLogic.map((i) => i.selectedOption)
    setIfOptions(options.filter((i) => !usedOptions.includes(i)))
  }, [options, conditionalLogic])

  useEffect(() => {
    if (questionType === "User Enter") {
      setOptions([""])
    }
  }, [questionType])

  const addOptions = useCallback(
    (option: string, index: number) => {
      const newOptions = [...options]
      newOptions[index] = option
      setOptions([...newOptions])
    },
    [options]
  )

  const handleContentChange = (value: string) => {
    setTitle(value);
  };

  const handleContentChangeDesc = (value: string) => {
    setDesc(value);
  };

  const removeOptions = useCallback(
    (index: number) => {
      const newOptions = [...options]
      newOptions.splice(index, 1)
      setOptions([...newOptions])
    },
    [options]
  )

  const getImage = (newImages: FileList | null) => {
    if (!newImages) return;

    const fileArray = Array.from(newImages) as File[];
    setImages((prevImages) => [...prevImages, ...fileArray]);

    const urlArray = fileArray.map((file) => URL.createObjectURL(file));
    setImageURLs((prevURLs) => [...prevURLs, ...urlArray]);
  };

  const deleteImage = (index) => {
    const newImages = images.filter((_, i) => i !== index)
    const newImageURLs = imageURLs.filter((_, i) => i !== index)
    setImages(newImages)
    setImageURLs(newImageURLs)
  }
  // const getImage = useCallback((image: File) => {
  //   setImage(image)
  //   setImageURL(URL.createObjectURL(image))
  // }, [])

  // const deleteImage = () => {
  //   setImage(null)
  //   setImageURL("")
  // }

  const updateConditionalLogic = useCallback(
    (e: string | boolean, index: number, key: string) => {
      let nextQuestion = ""
      let exercises = []

      const newConditionalLogic = [...conditionalLogic]
      newConditionalLogic[index][key] = e

      if (key === "nextQuestionText") {
        nextQuestion = questions.find((i) => i.title.includes(e.toString()))[
          "_id"
        ]
        newConditionalLogic[index]["nextQuestion"] = nextQuestion
      }

      if (key === "exercise") {
        getExercisesByTitle(e.toString())
      }

      if (key === "exercise" || key === "exerciseType") {
        newConditionalLogic[index]["exerciseList"] = []
        newConditionalLogic[index]["exerciseListText"] = []
        newConditionalLogic[index]["exerciseTag"] = ""
        newConditionalLogic[index]["exerciseCount"] = 0
      }

      if (key === "exerciseTag") {
        newConditionalLogic[index]["exerciseCount"] = 0
        newConditionalLogic[index]["exerciseList"] = []
        newConditionalLogic[index]["exerciseListText"] = []
        getExerciseListByTagId(
          exerciseTagList.find((i) => i.title === e.toString())["_id"]
        )
      }

      if (key === "exerciseListText") {
        exercises.push(
          exerciseList.find((i) => i.title.includes(e.toString()))["_id"]
        )
        newConditionalLogic[index]["exerciseList"] = exercises
      }
      setConditionalLogic([...newConditionalLogic])
    },
    [conditionalLogic, questions, exerciseList]
  )

  const addConditionalLogic = () => {
    const newConditionalLogic = [...conditionalLogic]

    newConditionalLogic.push({
      id: conditionalLogic.length + 1,
      isReportBlock: false,
      isExercise: false,
      selectedOption: null,
      action: null,
      nextQuestionText: null,
      nextQuestion: null,
      reportBlock: undefined,
      exercise: null,
      exerciseType: null,
      exerciseTag: null,
      exerciseList: [],
      exerciseListText: [],
      exerciseCount: 0
    })

    setConditionalLogic([...newConditionalLogic])
  }

  const removeConditionalLogic = (index: number) => {
    const newConditionalLogic = [...conditionalLogic]
    newConditionalLogic.splice(index, 1)
    setConditionalLogic([...newConditionalLogic])
  }

  const save = async () => {
    if (!category) {
      toast.error("Please Select category.")
      return
    }

    if (!questionType) {
      toast.error("Please Select question type.")
      return
    }

    if (!title) {
      toast.error("Please Add title.")
      return
    }

    if (options.length < 1) {
      toast.error("Please Add options.")
      return
    }

    if (isImage && !images.length) {
      toast.error("Please Select image.")
      return
    }
    // if (image && !imageURL) {
    //   toast.error("Please add image.")
    //   return
    // }

    const isSelectedOptionNull = conditionalLogic
      .map((i) => i.selectedOption)
      .some((j) => j === null)
    // const isActionNull = conditionalLogic.map((i) => i.action).some((j) => j === null)
    // const isNextQuestionNull = conditionalLogic.map((i) => i.nextQuestion).some((j) => j === null)

    if (isSelectedOptionNull) {
      toast.error("Please enter conditional logic.")
      return
    }

    const qBlock = conditionalLogic.length === 0 ? false : true

    const data = new FormData()
    data.append("sectionName", category)
    data.append("questionType", questionType)
    data.append("title", title)
    data.append("description", desc)
    data.append("options", JSON.stringify(options))
    data.append("imageRequired", isImage.toString())
    // isImage && data.append("image", image)
    isImage &&
      images.forEach((image, index) => {
        data.append(`image_${index}`, image)
      })
    qBlock && data.append("queryBlock", JSON.stringify(conditionalLogic))
    data.append("previousQuestion", null)

    const result = question
      ? await updateQuestionnaire(question._id, data, token)
      : await createQuestionnaire(data, token)

    if (result && result?.status) {
      toast.success(result.message)
      handleUpdate()
      setAddQuestion(false)
      setQuestion(null)
      setQuestionId(null)
    }
  }

  return (
    <div className="flex flex-col gap-32 p-20 pb-80 md:p-50">
      <div className="flex flex-col gap-32 md:flex-row">
        <div className="flex flex-col gap-10 md:w-1/2">
          <div className="w-full text-16 text-grey-med">Category</div>
          <AdminDropdown
            handler={setCategory}
            options={categoryList}
            placeholder="Select category"
            value={category}
          />
        </div>
        <div className="flex flex-col gap-10 md:w-1/2">
          <div className="w-full text-16 text-grey-med">Question Type</div>
          <AdminDropdown
            handler={setQuestionType}
            options={questionTypeList}
            placeholder="Select type"
            value={questionType}
          />
        </div>
      </div>

      <div className="flex flex-col gap-32 md:flex-row">
      <AdminTextEditor handler={handleContentChange} height={"200px"} placeholder={"Exercise Stress"} title={"Title"} value={title} />
      </div>
      

      <div className="flex flex-col gap-32 md:flex-row">
        <AdminTextArea
          handler={handleContentChangeDesc}
          placeholder={"Type here"}
          title={"Description"}
          value={desc}
        />
      </div>

      {options.map((option: string, key: number) => (
        <div key={`Option ${key + 2}`} className="flex flex-row gap-10">
          <AdminInput
            handler={(e) => addOptions(e, key)}
            placeholder={`Option ${key + 1}`}
            title={questionType === "User Enter" ? "Option Title" : "Options"}
            value={option}
          />
          {options.length > 1 && (
            <span onClick={() => removeOptions(key)}>
              <RiDeleteBin6Line className="mb-15 self-end text-24 text-red" />
            </span>
          )}
        </div>
      ))}

      {questionType !== "User Enter" && (
        <div
          className="flex max-w-max cursor-pointer text-blue"
          onClick={() => setOptions([...options, ""])}
        >
          <span className="underline">Add Option</span> &nbsp;{" "}
          <HiPlusCircle className="text-24" />
        </div>
      )}

      <div className="flex max-w-max cursor-pointer gap-10 text-blue">
        <AdminCheckbox
          handler={setIsImage}
          title={"Add Image"}
          value={isImage}
        />
      </div>

      {isImage && (
        <>
          {imageURLs.length > 0 && (
            <div className="flex flex-row flex-wrap gap-20">
              {imageURLs.map((url, index) => (
                <div key={index} className="relative flex items-end">
                  <div className="absolute top-16 right-16 z-40 cursor-pointer">
                    <RiDeleteBin6Line
                      className="text-20 text-black"
                      onClick={() => deleteImage(index)}
                    />
                  </div>
                  <img
                    alt=""
                    className="h-180 w-300 rounded-8 object-cover md:h-240"
                    src={url}
                  />
                </div>
              ))}
            </div>
          )}
          <AdminImageUpload handler={getImage} />
        </>
      )}

      {conditionalLogic.length > 0 && (
        <div className=" -mb-36 flex w-full rounded-8 rounded-b-1 bg-blue p-20 font-bold text-white">
          Conditional Logic
        </div>
      )}

      {conditionalLogic.map((data: ConditionInterface, key: number) => (
        <div
          key={data.id}
          className="relative flex flex-col gap-20 rounded-8 border-1 border-grey-light bg-white p-20"
        >
          <span onClick={() => removeConditionalLogic(key)}>
            <RiDeleteBin6Line className="b-15 absolute right-20 top-15 self-end text-24 text-red" />
          </span>

          <div className="flex w-full gap-30">
            <div className="flex w-1/2 flex-col gap-10">
              <div className="w-full text-16 text-grey-med">If</div>
              <AdminDropdown
                handler={(e) =>
                  updateConditionalLogic(e, key, "selectedOption")
                }
                options={ifOptions}
                placeholder="True"
                value={data.selectedOption}
              />
            </div>
            <div className="flex w-1/2 flex-col gap-10">
              <div className="w-full text-16 text-grey-med">Then</div>
              <AdminDropdown
                handler={(e) => updateConditionalLogic(e, key, "action")}
                options={then}
                placeholder="Jump"
                value={data.action}
              />
            </div>
          </div>

          <div className="flex w-1/2 flex-col gap-10">
            <div className="w-full text-16 text-grey-med">Next Question</div>
            <AdminDropdownWithSearch
              handler={(e) =>
                updateConditionalLogic(e, key, "nextQuestionText")
              }
              options={questions.map((e) => e.title)}
              placeholder="select"
              value={data.nextQuestionText}
            />
          </div>

          <div className="flex max-w-max cursor-pointer gap-10 text-blue">
            <AdminCheckbox
              handler={(e) => updateConditionalLogic(e, key, "isReportBlock")}
              title={"Add report block"}
              value={data.isReportBlock}
            />
          </div>

          {data.isReportBlock && (
            <div className="flex flex-col gap-32 md:flex-row">
              <AdminTextArea
                handler={(e) => updateConditionalLogic(e, key, "reportBlock")}
                placeholder={"Description"}
                title={""}
                value={data.reportBlock}
              />
            </div>
          )}

          <div className="flex max-w-max cursor-pointer gap-10 text-blue">
            <AdminCheckbox
              handler={(e) => updateConditionalLogic(e, key, "isExercise")}
              title={"Add Exercise"}
              value={data.isExercise}
            />
          </div>

          {data.isExercise && (
            <div className="flex w-full flex-col gap-20 md:flex-row">
              <div className="flex flex-col gap-10 md:w-1/3">
                <div className="w-full text-16 text-grey-med">Exercises</div>
                <AdminDropdown
                  handler={(e) => updateConditionalLogic(e, key, "exercise")}
                  options={exerciseOptionList}
                  placeholder="Select exercise"
                  value={data.exercise}
                />
              </div>

              {data.exercise && (
                <div className="flex flex-col gap-10 md:w-1/3">
                  <div className="w-full text-16 text-grey-med">
                    Exercise Type
                  </div>
                  <AdminDropdown
                    handler={(e) =>
                      updateConditionalLogic(e, key, "exerciseType")
                    }
                    options={exerciseTypeList}
                    placeholder="Select exercise type"
                    value={data.exerciseType}
                  />
                </div>
              )}

              {data.exerciseType && data.exerciseType === "Manual" && (
                <div className="flex flex-col gap-10 md:w-1/3">
                  <div className="w-full text-16 text-grey-med">
                    {data.exercise === "General"
                      ? "Exercise Level"
                      : "Exercise Tags"}
                  </div>
                  <AdminDropdown
                    handler={(e) =>
                      updateConditionalLogic(e, key, "exerciseTag")
                    }
                    options={exerciseTagList?.map((e) => e.title)}
                    placeholder="Select exercise type"
                    value={data.exerciseTag}
                  />
                </div>
              )}

              {data.exerciseTag && (
                <div className="flex flex-col gap-10 md:w-1/3">
                  <div className="w-full text-16 text-grey-med">Exercise</div>
                  <AdminDropdownMultieSelect
                    handler={(e) =>
                      updateConditionalLogic(e, key, "exerciseListText")
                    }
                    options={exerciseList?.map((e) => e.title)}
                    placeholder="Select exercise type"
                    value={[data.exerciseListText]}
                  />
                </div>
              )}

              {data.exerciseType && data.exerciseType === "Random" && (
                <div className="flex flex-col gap-10 md:w-1/3">
                  <AdminInput
                    handler={(e) =>
                      updateConditionalLogic(e, key, "exerciseCount")
                    }
                    placeholder={`Exercises count`}
                    title={"How many exercises you want per day"}
                    type={"number"}
                    value={data.exerciseCount.toString()}
                  />
                </div>
              )}
            </div>
          )}
        </div>
      ))}

      <div className="mx-30">
        <div
          className="flex w-full cursor-pointer items-center justify-center rounded-8 border-1 border-dashed border-blue bg-white p-10 text-blue"
          onClick={addConditionalLogic}
        >
          <HiPlusCircle className="text-24" /> &nbsp; Add Conditional Logic
        </div>
      </div>

      <div className="flex gap-30">
        <div
          className="flex w-full cursor-pointer items-center justify-center rounded-8 bg-blue p-10 text-white"
          onClick={() => save()}
        >
          {question ? "Update" : "Add"} Question
        </div>
        <div
          className="flex w-full cursor-pointer items-center justify-center rounded-8 border-1 border-blue bg-white p-10 text-blue"
          onClick={() => {
            setQuestion(null)
            setQuestionId(null)
            setAddQuestion(false)
          }}
        >
          Cancel
        </div>
      </div>
    </div>
  )
}

export default AddQuestion
