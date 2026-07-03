import Image from "next/image"
import React, { useCallback, useEffect, useState } from "react"
import { RiDeleteBinFill } from "react-icons/ri"
import { toast } from "react-toastify"

import Loader from "../../Loader"

import AdminNutritionList from "./AdminNutritionList"

import {
  addMeal,
  addNutritionExample,
  deleteMeal,
  nutritionExample,
  searchMeals,
  searchMealsDietType,
  updateMeal
} from "@/api/endPoint/example"
import AdminAddSearch from "@/components/admin/dashboard/AdminAddSearch"
import AdminButton from "@/components/admin/general/AdminButton"
import AdminButtonAdd from "@/components/admin/general/AdminButtonAdd"
import AdminButtonLoading from "@/components/admin/general/AdminButtonLoading"
import AdminButtonSave from "@/components/admin/general/AdminButtonSave"
import AdminDropdown from "@/components/admin/general/AdminDropdown"
import AdminDropdownMultieSelect from "@/components/admin/general/AdminDropdownMultieSelect"
import AdminInput from "@/components/admin/general/AdminInput"
import AdminTextEditor from "@/components/admin/general/AdminTextEditor"
import NavAdmin from "@/components/nav/NavAdmin"
import { Pagination } from "@/components/pagination/Pagination"
import WrapperDashboard from "@/components/wrapper/WrapperDashboard"
import { useProps } from "@/contexts/PropsContext"
import { URL as url } from "@/libs/constants"
import { UploadType } from "@/libs/enums"
import { LinkInterface } from "@/libs/interfaces"
import DropzoneFile from "@/utils/dropzone/DropzoneFile"

const AdminNutritionExamples = () => {
  const { token } = useProps()

  const [loading, setLoading] = useState<boolean>(false)
  const [btnLoading, setBtnLoading] = useState<boolean>(false)
  const [isAddNew, setIsAddNew] = useState<boolean>(false)

  const [categoryFilter, setCategoryFilter] = useState("")
  const [searchString, setSearchString] = useState("")

  const [categories, setCategories] = useState([])
  const [dietTypes, setDietTypes] = useState([])
  const [categoriesList, setCategoriesList] = useState([])

  const [meals, setMeals] = useState([])

  const [id, setId] = useState("")
  const [category, setCategory] = useState("")
  const [meal, setMeal] = useState("")
  const [dietType, setDietType] = useState("")
  const [name, setName] = useState("")
  const [ingredients, setIngredients] = useState("")
  const [recipe, setRecipe] = useState("")
  const [nutrition, setNutrition] = useState("")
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
      title: "Meal",
      value: "meal"
    },
    {
      title: "Meal Type",
      value: "mealType"
    },
    {
      title: "Name",
      value: "title"
    },
    {
      title: "Nutrition",
      value: "nutrition"
    }
  ])

  // const reader = new FileReader()

  const [toggles] = useState<LinkInterface[]>([
    { title: "Information", link: url.ADMIN.NUTRITION.INFORMATION },
    { title: "Examples", link: url.ADMIN.NUTRITION.EXAMPLES }
  ])

  useEffect(() => {
    getCategories()
    getMeals()
    getMealType()
  }, [])

  const getMealType = async () => {
    const result = await searchMealsDietType(token)
    if (result && result.status) {
      const newArr = result.data?.map((i) => i.mealType)
      setDietTypes(
        newArr.filter((item, index) => newArr.indexOf(item) === index)
      )
    }
  }

  const getCategories = async () => {
    const result = await nutritionExample(token)
    if (result && result.status) {
      setCategoriesList(result.data)
      setCategories(result.data?.map((i) => i.categoryName))
    }
  }

  const getMeals = async () => {
    setLoading(true)
    window.scrollTo(0, 0)
    let categoryId =
      categoryFilter && categoryFilter !== "All"
        ? categoriesList?.filter((i) => i.categoryName === categoryFilter)[0]
            ?._id
        : ""
    const sortBy =
      sortField && fieldsList.filter((i) => i.title === sortField)[0]?.value
    const result = await searchMeals(
      pageNo,
      perPage,
      categoryId,
      searchString,
      sortBy,
      "asc",
      token
    )
    if (result && result.status) {
      setMeals(result.data)
      setTotalPages(result.totalPages)
      setTotalQuestions(result.totalQuestions)
    }
    setLoading(false)
  }

  useEffect(() => {
    getMeals()
  }, [pageNo])

  useEffect(() => {
    pageNo !== "1" ? setPageNo("1") : getMeals()
  }, [searchString, categoryFilter, sortField])

  const onImageChange = useCallback(
    (v) => {
      setImage(null)
      setTimeout(function () {
        setImage(v)
      }, 1000)
    },
    [image]
  )

  const onSubmit = useCallback(async () => {
    if (
      !category ||
      !meal ||
      !dietType ||
      !name ||
      !nutrition ||
      !ingredients ||
      !recipe
    ) {
      toast.error("Please enter all fields")
      return
    }
    setBtnLoading(true)
    let categoryId = categoriesList?.filter(
      (i) => i.categoryName === category
    )[0]?._id
    const mealInfo = new FormData()
    mealInfo.append("meal", meal.toString())
    mealInfo.append("mealType", dietType)
    mealInfo.append("title", name)
    mealInfo.append("ingredients", ingredients)
    mealInfo.append("recipe", recipe)
    mealInfo.append("nutrition", nutrition)
    mealInfo.append("image", image ? image : null)
    mealInfo.append("categoryName", category)
    mealInfo.append("categoryId", categoryId)

    if (id) {
      const result = await updateMeal(categoryId, id, mealInfo, token)
      if (result && result.status) {
        getMeals()
        onAddNew()
        toast.success(result.message)
      }
    } else {
      const result = await addMeal(categoryId, mealInfo, token)
      if (result && result.status) {
        getMeals()
        onAddNew()
        toast.success(result.message)
      }
    }
    setBtnLoading(false)
  }, [category, meal, dietType, name, nutrition, ingredients, recipe, image])

  const onAddNew = useCallback(() => {
    setIsAddNew(!isAddNew)
    setId("")
    setMeal("")
    setDietType("")
    setCategory("")
    setName("")
    setIngredients("")
    setRecipe("")
    setNutrition("")
    setImage("")
  }, [isAddNew])

  const onEdit = useCallback(
    (id: string) => {
      const selectedMeal = meals?.filter((i) => i._id === id)[0]
      setId(selectedMeal?._id)
      setMeal(selectedMeal?.meal)
      setDietType(selectedMeal?.mealType)
      setCategory(selectedMeal?.categoryName)
      setName(selectedMeal?.title)
      setIngredients(selectedMeal?.ingredients)
      setRecipe(selectedMeal?.recipe)
      setNutrition(selectedMeal?.nutrition)
      setImage(selectedMeal?.image)
      setIsAddNew(!isAddNew)
    },
    [meals, isAddNew]
  )

  const onDelete = useCallback(
    async (id: string) => {
      let categoryId = meals?.filter((i) => i["_id"] === id)[0]?.categoryId
      const result = await deleteMeal(categoryId, id, token)
      if (result && result.status) {
        getMeals()
        toast.success(result.message)
      }
    },
    [meals]
  )

  const handlePages = useCallback((no) => {
    setPageNo(no.toString())
  }, [])

  const onCategoryChange = useCallback((c) => {
    setCategory(c)
  }, [])

  const onAddCategory = useCallback(
    async (category: string) => {
      if (categories.includes(category.toString())) {
        toast.info("Category is already in the list.")
      } else {
        const result = await addNutritionExample(
          {
            categoryName: category
          },
          token
        )
        if (result && result.status) {
          getCategories()
          toast.success("Category added to the list.")
        }
      }
    },
    [categories]
  )

  const onDietTypeChange = useCallback((c) => {
    setDietType(c)
  }, [])

  const onAddDietType = useCallback(
    async (dietType: string) => {
      if (dietTypes.includes(dietType.toString())) {
        toast.info("Diet Type is already in the list.")
      } else {
        setDietType(dietType)
        setDietTypes([...dietTypes, dietType])
        toast.success("Diet Type added to the list.")
      }
    },
    [dietTypes]
  )

  return (
    <>
      <NavAdmin title={"Nutrition examples"} toggles={toggles} />
      <WrapperDashboard>
        {!isAddNew ? (
          <div className="m-20 flex flex-col gap-20 pb-100 md:m-40">
            <AdminAddSearch
              fieldsList={fieldsList.map((i) => i.title)}
              searchString={searchString}
              setSearchString={setSearchString}
              setSortField={setSortField}
              setTagFilter={setCategoryFilter}
              showPopupBtn={false}
              sortField={sortField}
              tagFilter={categoryFilter}
              tagsList={categoriesList.map((i) => i.categoryName)}
              onAddNew={onAddNew}
            />
            {loading ? (
              <Loader />
            ) : (
              <>
                <AdminNutritionList
                  exerciseList={meals}
                  onDelete={onDelete}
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
            <div className="w-full text-16 text-grey-med">category</div>
            <div className="flex items-center gap-20">
              <div className="flex-1">
                <AdminDropdownMultieSelect
                  handler={onCategoryChange}
                  options={categories}
                  value={[category]}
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

            <AdminInput
              handler={setMeal}
              placeholder={"Enter Meal Number"}
              title={"Meal"}
              type={"Number"}
              value={meal}
            />

            <div className="w-full text-16 text-grey-med">Diet Type</div>
            <div className="flex items-center gap-20">
              <div className="flex-1">
                <AdminDropdown
                  handler={onDietTypeChange}
                  options={dietTypes}
                  value={dietType}
                />
              </div>
              <div className="flex-2 md:flex-1">
                <AdminButtonAdd
                  handler={onAddDietType}
                  placeholder={"Select Diet Type"}
                  title={""}
                />
              </div>
            </div>

            <AdminInput handler={setName} title={"Name"} value={name} />

            <AdminTextEditor
              handler={setIngredients}
              height="150px"
              placeholder={"Provide ingredients"}
              title={"Ingredients"}
              value={ingredients}
            />

            <AdminTextEditor
              handler={setRecipe}
              height="150px"
              placeholder={"Provide recipe"}
              title={"Recipe"}
              value={recipe}
            />
            <AdminInput
              handler={setNutrition}
              placeholder="Enter nutrition"
              title={"Nutrition"}
              value={nutrition}
            />

            <div className="grid w-full grid-cols-1 gap-20">
              <div className="w-full text-16 font-semibold text-grey-dark">
                Upload cover image
              </div>
              {image && (
                <div className="flex w-full items-center overflow-hidden rounded-8 md:w-520">
                  <div className="bg-dark-2 aspect-w-16 aspect-h-9 w-full bg-grey-med">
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

            <div className="flex w-full justify-start gap-20">
              {btnLoading ? (
                <AdminButtonLoading />
              ) : (
                <>
                  <AdminButtonSave handler={onSubmit} title={"Save"} />
                  <AdminButton handler={onAddNew} title={"Cancel"} />
                </>
              )}
            </div>
          </div>
        )}
      </WrapperDashboard>
    </>
  )
}

export default AdminNutritionExamples
