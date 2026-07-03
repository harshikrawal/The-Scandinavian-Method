import React, { useCallback, useEffect, useState } from "react"
import { RiDeleteBinFill } from "react-icons/ri"
import { toast } from "react-toastify"

import AdminExerciseList from "../posture/AdminExerciseList"

import {
  addTag,
  addTagInfo,
  deleteTag,
  deleteTagInfo,
  listExercises,
  listExercisesTags,
  updateTag,
  updateTagInfo
} from "@/api/endPoint/exercise"
import { exerciseDays } from "@/api/endPoint/questionnaire"
import AdminAddSearch from "@/components/admin/dashboard/AdminAddSearch"
import AdminButton from "@/components/admin/general/AdminButton"
import AdminButtonAdd from "@/components/admin/general/AdminButtonAdd"
import AdminButtonLoading from "@/components/admin/general/AdminButtonLoading"
import AdminButtonSave from "@/components/admin/general/AdminButtonSave"
import AdminDropdownMultieSelect from "@/components/admin/general/AdminDropdownMultieSelect"
import AdminInput from "@/components/admin/general/AdminInput"
import AdminTextArea from "@/components/admin/general/AdminTextArea"
import ModalTags from "@/components/modal/ModalTags"
import NavAdmin from "@/components/nav/NavAdmin"
import { Pagination } from "@/components/pagination/Pagination"
import WrapperDashboard from "@/components/wrapper/WrapperDashboard"
import { useProps } from "@/contexts/PropsContext"
import { URL as url } from "@/libs/constants"
import { UploadType } from "@/libs/enums"
import {
  ExerciseListInterface,
  ExerciseTagsInterface,
  LinkInterface
} from "@/libs/interfaces"
import Loader from "@/src/views/Loader"
import DropzoneFile from "@/utils/dropzone/DropzoneFile"
import Video from "@/utils/elements/Video"

const AdminExercisePosture = () => {
  const { token } = useProps()

  const [loading, setLoading] = useState<boolean>(false)
  const [btnLoading, setBtnLoading] = useState<boolean>(false)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [day, setDay] = useState<any[]>([])
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [video, setVideo] = useState("")
  const [tag, setTag] = useState([])

  const [exercise, setExercise] = useState<ExerciseListInterface>()

  const [exerciseList, setExerciseList] = useState<ExerciseListInterface[]>()
  const [daysList, setDaysList] = useState([])
  const [tagsList, setTagsList] = useState([])
  const [allTags, setAllTags] = useState<ExerciseTagsInterface>()
  const [exerciseFilter, setExerciseFilter] = useState("")

  const [open, setOpen] = useState<boolean>(false)
  const [isAddNew, setIsAddNew] = useState<boolean>(false)

  const [pageNo, setPageNo] = useState(1)
  const perPage = 10
  const [totalPages, setTotalPages] = useState(0)
  const [totalQuestions, setTotalQuestions] = useState(0)

  const [searchString, setSearchString] = useState("")

  const [sortField, setSortField] = useState("")
  const [fieldsList] = useState([
    {
      title: "Description",
      value: "description"
    },
    {
      title: "Phases",
      value: "day"
    },
    {
      title: "Tag",
      value: "tag"
    },
    {
      title: "Title",
      value: "title"
    }
  ])

  const [toggles] = useState<LinkInterface[]>([
    { title: "Information", link: url.ADMIN.EXERCISES.INFORMATION },
    { title: "General", link: url.ADMIN.EXERCISES.GENERAL },
    { title: "Postural", link: url.ADMIN.EXERCISES.POSTURAL }
  ])

  useEffect(() => {
    exercises()
    exercisesTags()
    getExercisePhases()
  }, [])

  useEffect(() => {
    exercises()
  }, [pageNo])

  useEffect(() => {
    pageNo !== 1 ? setPageNo(1) : exercises()
  }, [searchString, exerciseFilter, sortField])

  const exercises = async () => {
    setLoading(true)
    window.scrollTo(0, 0)
    const tagId =
      exerciseFilter && exerciseFilter !== "All"
        ? allTags?.tags?.filter((i) => i.title === exerciseFilter)[0]?._id
        : ""
    const sortBy =
      sortField && fieldsList.filter((i) => i.title === sortField)[0]?.value
    const result = await listExercises(
      pageNo.toString(),
      perPage.toString(),
      tagId,
      searchString,
      "Postural",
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
        (i) => i.title === "Postural"
      )[0]
      setAllTags(tagResultData)
      setTagsList(tagResultData?.tags?.map((i) => i.title))
    }
  }

  const getExercisePhases = async () => {
    setLoading(true)
    const result = await exerciseDays("63c66395baf62e5c23857c22", token)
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

  const onAddTag = useCallback(
    async (name: string) => {
      if (tagsList.includes(name)) {
        toast.info("Tag is already in the list.")
      } else {
        const result = await addTag("63c66395baf62e5c23857c22", name, token) //63c66311d7e1159d5066b1a2
        if (result && result.status) {
          exercisesTags()
          setTagsList([...tagsList, name])
          toast.success("Tag added to the list.")
        }
      }
    },
    [exerciseList, tagsList]
  )

  const onDeleteTag = useCallback(async (id: string) => {
    setLoading(true)
    const result = await deleteTag("63c66395baf62e5c23857c22", id, token) //63c66311d7e1159d5066b1a2
    if (result && result.status) {
      exercisesTags()
      toast.success("Tag deleted from the list.")
    }
    setLoading(false)
  }, [])

  const onUpdateTag = useCallback(async (id: string, value: string) => {
    setLoading(true)
    const result = await updateTag("63c66395baf62e5c23857c22", id, value, token) //63c66311d7e1159d5066b1a2
    if (result && result.status) {
      exercisesTags()
      toast.success("Tag updated successfully.")
    }
    setLoading(false)
  }, [])

  const onAddDay = useCallback(
    (day: string) => {
      if (daysList.includes(day.toString())) {
        toast.info("Phase is already in the list.")
      } else {
        setDaysList([...daysList, day])
        toast.success("Phase added to the list.")
      }
    },
    [daysList]
  )

  const onSave = useCallback(async () => {
    if (!day) {
      toast.error("Please select a valid Phase.")
      return
    }
    if (!name || !description || tag.length <= 0) {
      toast.error("Please fill all the details.")
      return
    }
    setBtnLoading(true)
    const tagInfo = new FormData()
    tagInfo.append("video", video)
    tagInfo.append("title", name)
    tagInfo.append("description", description)
    tagInfo.append("day", JSON.stringify(day))
    tagInfo.append("exerciseCategoryId", allTags._id)
    tagInfo.append("tag", JSON.stringify(tag))
    tagInfo.append(
      "tagId",
      JSON.stringify(
        tag.map((t) => allTags.tags.filter((i) => i.title === t)[0]._id)
      )
    )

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
  }, [day, description, name, allTags, tag, exercise, isAddNew, video])

  const onAddNew = useCallback(() => {
    setIsAddNew(!isAddNew)
    setExercise(undefined)
    setDescription("")
    setName("")
    setTag([])
    setVideo("")
    setDay([])
  }, [isAddNew])

  const handlePages = useCallback((no) => {
    setPageNo(no)
  }, [])

  const onEdit = useCallback(
    (id: string) => {
      const exercise = exerciseList?.filter((i) => i._id === id)[0]
      const tt: string[] = exercise?.tag?.map((val) => val.title || val)
      setExercise(exercise)
      setDescription(exercise?.description)
      setName(exercise?.title)
      setDay(exercise?.day)
      setTag(tt)
      setVideo(exercise?.video)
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
  const onTagChange = useCallback(
    (d) => {
      tag.includes(d.toString())
        ? setTag([...tag.filter((value) => value !== d.toString())])
        : setTag([...tag, d.toString()])
    },
    [tag]
  )

  const onVideoChange = useCallback(
    (v) => {
      setVideo(null)
      setTimeout(function () {
        setVideo(v)
      }, 1000)
    },
    [video]
  )

  return (
    <>
      <NavAdmin
        cols={toggles.length}
        title={"Postural exercises"}
        toggles={toggles}
      />
      <WrapperDashboard side>
        {!isAddNew ? (
          <div className="m-20 flex flex-col gap-20 pb-100 md:m-40">
            <AdminAddSearch
              fieldsList={fieldsList.map((i) => i.title)}
              popupBtnTitle={"Tags"}
              searchString={searchString}
              setOpen={setOpen}
              setSearchString={setSearchString}
              setSortField={setSortField}
              setTagFilter={setExerciseFilter}
              showPopupBtn={true}
              sortField={sortField}
              tagFilter={exerciseFilter}
              tagsList={tagsList}
              onAddNew={onAddNew}
            />
            <ModalTags
              add={onAddTag}
              handler={() => setOpen(!open)}
              list={allTags?.tags}
              open={open}
              title={"Tags"}
              onDelete={onDeleteTag}
              onUpdate={onUpdateTag}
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
          <div className="m-20 grid grid-cols-1 gap-24 pb-100 md:m-40">
            <div className="w-full text-16 text-grey-med">Phases</div>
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
                  placeholder={"Enter Phases"}
                  title={""}
                />
              </div>
            </div>

            <div className="w-full text-16 text-grey-med">Tag</div>
            <div className="flex items-center gap-20">
              <div className="flex-1">
                <AdminDropdownMultieSelect
                  handler={onTagChange}
                  options={tagsList}
                  value={[tag]}
                />
              </div>
              <div className="flex-2 md:flex-1">
                <AdminButtonAdd
                  handler={onAddTag}
                  placeholder={"Enter Tag Name"}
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

            <div className="grid w-full grid-cols-1 gap-20">
              <div className="w-full text-16 font-semibold text-grey-dark">
                Upload video
              </div>
              {video ? (
                <div className="flex h-auto items-center md:w-520">
                  <Video
                    src={
                      typeof video !== "string"
                        ? URL.createObjectURL(
                            new Blob([video], { type: "video" })
                          )
                        : video
                    }
                  />
                  <p
                    className="ml-14 font-bold text-red"
                    onClick={() => onVideoChange(null)}
                  >
                    <RiDeleteBinFill className="cursor-pointer text-22 text-red" />
                  </p>
                </div>
              ) : (
                ""
              )}
              <DropzoneFile
                setFileNew={onVideoChange}
                type={UploadType.Video}
              />
            </div>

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

export default AdminExercisePosture
