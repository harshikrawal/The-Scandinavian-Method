import React, { useCallback, useEffect, useState } from "react"
import { toast } from "react-toastify"

import AdminExerciseList from "./AdminExerciseList"

import {
  addTagInfo,
  deleteTagInfo,
  listExercises,
  listExercisesTags,
  updateTagInfo
} from "@/api/endPoint/exercise"
import { exerciseDays } from "@/api/endPoint/questionnaire"
import AdminAddSearch from "@/components/admin/dashboard/AdminAddSearch"
import AdminButton from "@/components/admin/general/AdminButton"
import AdminButtonAdd from "@/components/admin/general/AdminButtonAdd"
import AdminButtonLoading from "@/components/admin/general/AdminButtonLoading"
import AdminButtonSave from "@/components/admin/general/AdminButtonSave"
import AdminDropdown from "@/components/admin/general/AdminDropdown"
import AdminDropdownMultieSelect from "@/components/admin/general/AdminDropdownMultieSelect"
import AdminInput from "@/components/admin/general/AdminInput"
import AdminTextArea from "@/components/admin/general/AdminTextArea"
import NavAdmin from "@/components/nav/NavAdmin"
import { Pagination } from "@/components/pagination/Pagination"
import WrapperDashboard from "@/components/wrapper/WrapperDashboard"
import { useProps } from "@/contexts/PropsContext"
import { URL } from "@/libs/constants"
import {
  LinkInterface,
  ExerciseListInterface,
  ExerciseTagsInterface
} from "@/libs/interfaces"
import Loader from "@/src/views/Loader"

const AdminExerciseGeneral = () => {
  const { token } = useProps()

  const [loading, setLoading] = useState<boolean>(false)
  const [btnLoading, setBtnLoading] = useState<boolean>(false)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [day, setDay] = useState<any[]>([])
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [tag, setTag] = useState("")

  const [exercise, setExercise] = useState<ExerciseListInterface>()

  const [exerciseList, setExerciseList] = useState<ExerciseListInterface[]>()
  const [daysList, setDaysList] = useState([])
  const [tagsList, setTagsList] = useState([])
  const [allTags, setAllTags] = useState<ExerciseTagsInterface>()
  const [tagFilter, setTagFilter] = useState("")
  const [sortField, setSortField] = useState("")
  const [fieldsList] = useState([
    {
      title: "Day",
      value: "day"
    },
    {
      title: "Description",
      value: "description"
    },
    {
      title: "Exercise Level",
      value: "tag"
    },
    {
      title: "Title",
      value: "title"
    }
  ])

  const [isAddNew, setIsAddNew] = useState<boolean>(false)

  const [pageNo, setPageNo] = useState(1)
  const perPage = 10
  const [totalPages, setTotalPages] = useState(0)
  const [totalQuestions, setTotalQuestions] = useState(0)

  const [searchString, setSearchString] = useState("")

  const [toggles] = useState<LinkInterface[]>([
    { title: "Information", link: URL.ADMIN.EXERCISES.INFORMATION },
    { title: "General", link: URL.ADMIN.EXERCISES.GENERAL },
    { title: "Postural", link: URL.ADMIN.EXERCISES.POSTURAL }
  ])

  useEffect(() => {
    exercises()
    exercisesTags()
    getExerciseDays()
  }, [])

  useEffect(() => {
    exercises()
  }, [pageNo])

  useEffect(() => {
    pageNo !== 1 ? setPageNo(1) : exercises()
  }, [searchString, tagFilter, sortField])

  const exercises = async () => {
    setLoading(true)
    window.scrollTo(0, 0)
    const tagId =
      tagFilter && tagFilter !== "All"
        ? allTags?.tags?.filter((i) => i.title === tagFilter)[0]?._id
        : ""
    const sortBy =
      sortField && fieldsList.filter((i) => i.title === sortField)[0]?.value
    const result = await listExercises(
      pageNo.toString(),
      perPage.toString(),
      tagId,
      searchString,
      "General",
      sortBy,
      "asc",
      token
    )
    if (result && result.status) {
      const list = result?.data
      setExerciseList(list)
      setTotalPages(result.totalPages)
      setTotalQuestions(result.totalQuestions)
    }
    setLoading(false)
  }

  const exercisesTags = async () => {
    const tagResult = await listExercisesTags(token)
    if (tagResult && tagResult.status) {
      const tagResultData = tagResult.data.filter(
        (i) => i.title === "General"
      )[0]
      setAllTags(tagResultData)
      setTagsList(tagResultData?.tags?.map((i) => i.title))
    }
  }

  const getExerciseDays = async () => {
    setLoading(true)
    const result = await exerciseDays("63c66311d7e1159d5066b1a2", token)
    if (result && result.status) {
      setDaysList(result.data)
    }
    setLoading(false)
  }

  const onDeleteExercise = useCallback(async (id: string) => {
    const result = await deleteTagInfo(id, token)
    if (result && result.status) {
      exercises()
      toast.success(result.message)
    }
  }, [])

  const onAddDay = useCallback(
    (day: string) => {
      if (daysList.includes(day.toString())) {
        toast.info("Day is already in the list.")
      } else {
        setDaysList([...daysList, day])
        toast.success("Day added to the list.")
      }
    },
    [daysList]
  )

  const onSave = useCallback(async () => {
    if (!day) {
      toast.error("Please select a valid Day.")
      return
    }
    if (!name || !description || !tag) {
      toast.error("Please fill all the details.")
      return
    }
    setBtnLoading(true)
    const tagInfo = new FormData()
    tagInfo.append("video", "")
    tagInfo.append("title", name)
    tagInfo.append("description", description)
    tagInfo.append("day", JSON.stringify(day))
    tagInfo.append("exerciseCategoryId", allTags._id)
    tagInfo.append(
      "tagId",
      JSON.stringify([allTags.tags.filter((i) => i.title === tag)[0]._id])
    )
    tagInfo.append("tag", JSON.stringify([tag]))

    if (exercise) {
      const result = await updateTagInfo(exercise._id, tagInfo, token)
      if (result && result.status) {
        exercises()
        toast.success(result.message)
        setIsAddNew(!isAddNew)
      }
    } else {
      const result = await addTagInfo(tagInfo, token)
      if (result && result.status) {
        exercises()
        toast.success(result.message)
        setIsAddNew(!isAddNew)
      }
    }
    setBtnLoading(false)
  }, [day, description, name, allTags, tag, exercise, isAddNew])

  const onAddNew = useCallback(() => {
    setIsAddNew(!isAddNew)
    setExercise(undefined)
    setDescription("")
    setName("")
    setTag("")
    setDay([])
  }, [isAddNew])

  const handlePages = useCallback((no) => {
    setPageNo(no)
  }, [])

  const onEdit = useCallback(
    (id: string) => {
      const exercise = exerciseList?.filter((i) => i._id === id)[0]
      setExercise(exercise)
      setDescription(exercise?.description)
      setName(exercise?.title)
      setDay(exercise?.day)
      setTag(
        exercise?.tag[0]["title"] || (exercise?.tag[0] as unknown as string)
      )
      setIsAddNew(!isAddNew)
    },
    [exerciseList]
  )

  const onDayChange = useCallback(
    (d) => {
      day.includes(d.toString())
        ? setDay([...day.filter((value) => value !== d.toString())])
        : setDay([...day, d.toString()])
    },
    [day]
  )

  return (
    <>
      <NavAdmin cols={toggles.length} title={"General exercises"} toggles={toggles} />

      <WrapperDashboard side>
        {!isAddNew ? (
          <div className="m-20 flex flex-col gap-20 pb-100 md:m-40">
            <AdminAddSearch
              fieldsList={fieldsList.map((i) => i.title)}
              searchString={searchString}
              setSearchString={setSearchString}
              setSortField={setSortField}
              setTagFilter={setTagFilter}
              showPopupBtn={false}
              sortField={sortField}
              tagFilter={tagFilter}
              tagsList={tagsList}
              onAddNew={onAddNew}
            />
            {loading ? (
              <Loader />
            ) : (
              <>
                <AdminExerciseList
                  exerciseList={exerciseList}
                  onDelete={onDeleteExercise}
                  onEdit={onEdit}
                />
                {totalPages >= 1 && (
                  <Pagination
                    handlePagination={handlePages}
                    page={pageNo}
                    perPage={perPage}
                    total={totalQuestions}
                    totalPages={totalPages}
                  />
                )}
              </>
            )}
          </div>
        ) : (
          <div className="m-20 grid grid-cols-1 gap-24 md:m-40">
            <div className="w-full text-16 text-grey-med">Exercise Level</div>
            <div className="flex items-center gap-20">
              <div className="w-full md:w-1/2">
                <AdminDropdown
                  handler={setTag}
                  options={tagsList}
                  value={tag}
                />
              </div>
              {/* <div className="flex-2 md:flex-1">
                <AdminButtonAdd handler={onAddTag} placeholder={"Enter Tag Name"} title={""} />
              </div> */}
            </div>

            <div className="w-full text-16 text-grey-med">Day</div>
            <div className="flex items-center gap-20">
              <div className="flex-1">
                <AdminDropdownMultieSelect
                  handler={onDayChange}
                  options={daysList}
                  value={[day]}
                />
              </div>
              <div className="flex-2 md:flex-1">
                <AdminButtonAdd
                  handler={onAddDay}
                  placeholder={"Enter Day"}
                  title={""}
                />
              </div>
            </div>

            <AdminInput handler={setName} title={"Title"} value={name} />

            <AdminTextArea
              handler={setDescription}
              title={"Description"}
              value={description}
            />

            <div className="disabled flex w-full justify-start gap-20">
              {btnLoading ? (
                <AdminButtonLoading />
              ) : (
                <>
                  <AdminButtonSave handler={onSave} />
                  <AdminButton handler={onAddNew} title="cancel" />
                </>
              )}
            </div>
          </div>
        )}
      </WrapperDashboard>
    </>
  )
}

export default AdminExerciseGeneral
