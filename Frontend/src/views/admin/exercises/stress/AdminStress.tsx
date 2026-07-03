import Image from "next/image"
import React, { useCallback, useEffect, useState } from "react"
import { RiDeleteBinFill } from "react-icons/ri"
import { toast } from "react-toastify"

import AdminStressList from "./AdminStressList"

import {
  addStress,
  addStressCategory,
  deleteStress,
  deleteStressCategory,
  searchStressManagement,
  stressManagement,
  updateStress,
  updateStressCategory
} from "@/api/endPoint/stress"
import AdminAddSearch from "@/components/admin/dashboard/AdminAddSearch"
import AdminButton from "@/components/admin/general/AdminButton"
import AdminButtonAdd from "@/components/admin/general/AdminButtonAdd"
import AdminButtonLoading from "@/components/admin/general/AdminButtonLoading"
import AdminButtonSave from "@/components/admin/general/AdminButtonSave"
import AdminDropdown from "@/components/admin/general/AdminDropdown"
import AdminInput from "@/components/admin/general/AdminInput"
import AdminTextEditor from "@/components/admin/general/AdminTextEditor"
import ModalTags from "@/components/modal/ModalTags"
import NavAdmin from "@/components/nav/NavAdmin"
import { Pagination } from "@/components/pagination/Pagination"
import WrapperDashboard from "@/components/wrapper/WrapperDashboard"
import { useProps } from "@/contexts/PropsContext"
import { UploadType } from "@/libs/enums"
import DropzoneFile from "@/src/utils/dropzone/DropzoneFile"
import Video from "@/src/utils/elements/Video"
import Loader from "@/src/views/Loader"

const AdminStress = () => {
  const { token } = useProps()

  const [loading, setLoading] = useState<boolean>(false)
  const [btnLoading, setBtnLoading] = useState<boolean>(false)
  const [isAddNew, setIsAddNew] = useState<boolean>(false)
  const [open, setOpen] = useState<boolean>(false)

  const [categories, setCategories] = useState([])
  const [categoriesList, setCategoriesList] = useState([])
  const [stressList, setStressList] = useState([])

  const [categoryFilter, setCategoryFilter] = useState("")
  const [searchString, setSearchString] = useState("")

  const [id, setId] = useState("")
  const [category, setCategory] = useState("")
  const [video, setVideo] = useState("")
  const [description, setDescription] = useState("")
  const [title, setTitle] = useState("")
  const [image, setImage] = useState("")

  const [pageNo, setPageNo] = useState("1")
  const perPage = "10"
  const [totalPages, setTotalPages] = useState(0)
  const [totalQuestions, setTotalQuestions] = useState(0)

  const [sortField, setSortField] = useState("")
  const [fieldsList] = useState([
    {
      title: "Category",
      value: "categoryName"
    },
    {
      title: "Description",
      value: "description"
    },
    {
      title: "Title",
      value: "title"
    }
  ])

  useEffect(() => {
    getStressTags()
    getStress()
  }, [])

  const getStressTags = async () => {
    const result = await stressManagement(token)
    if (result && result.status) {
      setCategoriesList(result.data)
      setCategories(result.data?.map((i) => i.categoryName))
    }
  }

  const getStress = async () => {
    setLoading(true)
    window.scrollTo(0, 0)
    let categoryId =
      categoryFilter && categoryFilter !== "All"
        ? categoriesList?.filter((i) => i.categoryName === categoryFilter)[0]
            ?._id
        : ""
    const sortBy =
      sortField && fieldsList.filter((i) => i.title === sortField)[0]?.value
    const result = await searchStressManagement(
      pageNo,
      perPage,
      searchString,
      categoryId,
      sortBy,
      "asc",
      token
    )
    if (result && result.status) {
      setStressList(result.data)
      setTotalPages(result.totalPages)
      setTotalQuestions(result.totalQuestions)
    }
    setLoading(false)
  }

  useEffect(() => {
    getStress()
  }, [pageNo])

  useEffect(() => {
    pageNo !== "1" ? setPageNo("1") : getStress()
  }, [searchString, categoryFilter, sortField])

  const onAddNew = useCallback(() => {
    setIsAddNew(!isAddNew)
    setId("")
    setCategory("")
    setDescription("")
    setTitle("")
    setVideo("")
    setImage("")
  }, [isAddNew])

  const onSave = useCallback(async () => {
    if (!category || !description || !title) {
      toast.error("Please fill all the details.")
      return
    }
    setBtnLoading(true)
    const categoryId = categoriesList.filter(
      (c) => c.categoryName === category
    )[0]._id
    const categoryInfo = new FormData()
    categoryInfo.append("description", description)
    categoryInfo.append("title", title)
    categoryInfo.append("video", video ? video : null)
    categoryInfo.append("image", image ? image : null)
    categoryInfo.append("categoryName", category)
    categoryInfo.append("categoryId", categoryId)

    if (id) {
      const result = await updateStress(categoryId, id, categoryInfo, token)
      if (result && result.status) {
        onAddNew()
        getStress()
        toast.success(result.message)
      }
    } else {
      const result = await addStress(categoryId, categoryInfo, token)
      if (result && result.status) {
        onAddNew()
        getStress()
        toast.success(result.message)
      }
    }
    setBtnLoading(false)
  }, [id, category, title, description, video, image])

  const handlePages = useCallback((no) => {
    setPageNo(no.toString())
  }, [])

  const onAddCategory = useCallback(
    async (category: string) => {
      if (categories.includes(category.toString())) {
        toast.info("Category is already in the list.")
      } else {
        const result = await addStressCategory(
          {
            categoryName: category
          },
          token
        )
        if (result && result.status) {
          getStressTags()
          toast.success("Category added to the list.")
        }
      }
    },
    [categories]
  )

  const onUpdateCategory = useCallback(
    async (id: string, value: string) => {
      const result = await updateStressCategory(
        {
          categoryName: value
        },
        id,
        token
      )
      if (result && result.status) {
        getStressTags()
        toast.success("Category updated successfully.")
      }
    },
    [categories]
  )

  const onDeleteCategory = useCallback(
    async (id: string) => {
      const result = await deleteStressCategory(id, token)
      if (result && result.status) {
        getStressTags()
        toast.success("Category deleted from the list.")
      }
    },
    [categories]
  )

  const onCategoryChange = useCallback((c) => {
    setCategory(c)
  }, [])

  const onVideoChange = useCallback(
    (v) => {
      setVideo(null)
      setTimeout(function () {
        setVideo(v)
      }, 1000)
    },
    [video]
  )

  const onEdit = useCallback(
    (id: string) => {
      const stress = stressList?.filter((i) => i._id === id)[0]
      setId(stress?._id)
      setCategory(stress?.categoryName ? stress?.categoryName : null)
      setDescription(stress?.description ? stress?.description : null)
      setTitle(stress?.title ? stress?.title : null)
      setVideo(stress?.video ? stress?.video : null)
      setImage(stress?.image ? stress?.image : null)
      setIsAddNew(!isAddNew)
    },
    [stressList]
  )

  const onDeleteStress = useCallback(
    async (id: string) => {
      let detailId = stressList?.filter((i) => i._id === id)[0].categoryId
      const result = await deleteStress(detailId, id, token)
      if (result && result.status) {
        getStress()
        toast.success(result.message)
      }
    },
    [stressList]
  )

  const onImageChange = useCallback(
    (v) => {
      setImage(null)
      setTimeout(function () {
        setImage(v)
      }, 1000)
    },
    [image]
  )

  return (
    <>
      <NavAdmin title={"Stress management"} />
      <WrapperDashboard>
        <div className="grid w-full grid-cols-1 gap-24">
          {!isAddNew ? (
            <div className="m-20 flex flex-col gap-20 pb-100 md:m-40">
              <AdminAddSearch
                fieldsList={fieldsList.map((i) => i.title)}
                popupBtnTitle={"Categories"}
                searchString={searchString}
                setOpen={setOpen}
                setSearchString={setSearchString}
                setSortField={setSortField}
                setTagFilter={setCategoryFilter}
                showPopupBtn={true}
                sortField={sortField}
                tagFilter={categoryFilter}
                tagsList={categories}
                onAddNew={onAddNew}
              />
              <ModalTags
                list={categoriesList.map((i) => ({
                  title: i.categoryName,
                  _id: i._id
                }))}
                add={onAddCategory}
                handler={() => setOpen(!open)}
                open={open}
                title={"Categories"}
                onDelete={onDeleteCategory}
                onUpdate={onUpdateCategory}
              />
              {loading ? (
                <Loader />
              ) : (
                <>
                  <AdminStressList
                    exerciseList={stressList}
                    onDelete={onDeleteStress}
                    onEdit={onEdit}
                  />
                  {totalPages >= 1 && (
                    <Pagination
                      handlePagination={handlePages}
                      page={Number(pageNo)}
                      perPage={Number(perPage)}
                      total={totalQuestions}
                      totalPages={totalPages}
                    />
                  )}
                </>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-24 pb-100 md:m-40 ">
              <div className="w-full text-16 text-grey-med">Category</div>
              <div className="flex items-center gap-20">
                <div className="flex-1">
                  <AdminDropdown
                    handler={onCategoryChange}
                    options={categories}
                    value={category}
                  />
                </div>
                <div className="flex-2 md:flex-1">
                  <AdminButtonAdd
                    handler={onAddCategory}
                    placeholder={"Enter Category"}
                    title={""}
                  />
                </div>
              </div>

              <AdminInput handler={setTitle} title={"Title"} value={title} />

              <div className="grid w-full grid-cols-1 gap-20">
                <div className="w-full text-16 font-semibold text-grey-dark">
                  Upload image (optional)
                </div>
                {image && (
                  <div className="flex w-full items-center overflow-hidden rounded-8 md:w-520">
                    <div className="bg-dark-2 aspect-w-16 aspect-h-9 w-full items-center bg-grey-med">
                      <Image
                        src={
                          typeof image !== "string"
                            ? URL.createObjectURL(
                                new Blob([image], { type: "image" })
                              )
                            : image
                        }
                        alt="image"
                        className="w-auto rounded-8 object-cover"
                        fill
                      />
                    </div>
                    <p
                      className="ml-14 font-bold text-red"
                      onClick={() => onImageChange("")}
                    >
                      <RiDeleteBinFill className="cursor-pointer text-22 text-red" />
                    </p>
                  </div>
                )}
                <DropzoneFile
                  setFileNew={onImageChange}
                  type={UploadType.Image}
                />
              </div>

              <AdminTextEditor
                handler={setDescription}
                height="150px"
                title={"Description"}
                value={description}
              />

              <div className="grid w-full grid-cols-1 gap-20">
                <div className="w-full text-16 font-semibold text-grey-dark">
                  Upload video (optional)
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
                      onClick={() => setVideo("")}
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
        </div>
      </WrapperDashboard>
    </>
  )
}

export default AdminStress
