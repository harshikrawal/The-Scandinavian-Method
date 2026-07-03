import React, { useEffect, useState } from "react"
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md"
import ScrollContainer from "react-indiana-drag-scroll"

import { searchMeals } from "@/api/endPoint/example"
import Nav from "@/components/nav/Nav"
import NutritionSection from "@/components/nutrition/NutritionSection"
import ProfileDropdown from "@/components/profile/ProfileDropdown"
import WrapperDashboard from "@/components/wrapper/WrapperDashboard"
import { useProps } from "@/contexts/PropsContext"
import { URL } from "@/libs/constants"
import { LinkInterface, RecipeInterface } from "@/libs/interfaces"
import Loading from "@/public/img/loading.svg"

const NutritionExamples = () => {
  const { token } = useProps()

  const [meals, setMeals] = useState<RecipeInterface[]>([])
  const [loading, setLoading] = useState<boolean>(false)
  const [category, setCategory] = useState<string>("All")
  const [filters, setFilters] = useState<boolean>(false)

  const [toggles] = useState<LinkInterface[]>([
    { title: "Examples", link: URL.DASHBOARD.NUTRITION.EXAMPLES },
    { title: "Information", link: URL.DASHBOARD.NUTRITION.INFORMATION }
  ])

  const getMeals = async () => {
    setLoading(true)
    const result = await searchMeals("1", "100", "", "", "", "", token)
    if (result && result.status) {
      setMeals(result.data)
    }
    setLoading(false)
  }

  useEffect(() => {
    getMeals()
  }, [])

  const uniqueCategory = []
  meals.forEach((element) => {
    const isDuplicate = uniqueCategory.includes(element.categoryName)
    if (!isDuplicate) {
      uniqueCategory.push(element.categoryName)
    }
  })

  const handler = (e) => {
    setCategory(e)
    setFilters(true)
    if (e === "All") {
      setFilters(false)
    }
  }

  const leftScroll = (data) => {
    let collection = document.getElementsByClassName("leftScroll")
    collection[data].scrollLeft += 300
  }
  const rightScroll = (data) => {
    let collection = document.getElementsByClassName("leftScroll")
    collection[data].scrollLeft -= 300
  }

  return (
    <>
      <Nav title={"Nutrition"} toggles={toggles} />
      <WrapperDashboard>
        {loading ? (
          <div className="flex h-[50vh] items-center justify-center">
            <Loading className="h-40 w-40 animate-spin" />
          </div>
        ) : (
          <>
            <div className="mb-20 flex items-center justify-end sm:p-10 md:p-20">
              <div className="mr-20">
                <p className="text-20 font-semibold text-blue">Filter by:</p>
              </div>
              <div>
                <ProfileDropdown
                  handler={(e) => handler(e)}
                  options={["All", ...uniqueCategory]}
                  value={category}
                />
              </div>
            </div>
            <div className="grid w-full grid-cols-1 sm:p-10  md:p-20">
              {filters ? (
                <>
                  <NutritionSection recipes={meals} title={category} />
                </>
              ) : (
                <>
                  {uniqueCategory &&
                    uniqueCategory?.map((data, index) => (
                      <div key={data}>
                        <div className="grid grid-cols-1 gap-12 sm:gap-16">
                          <div className="mb-16 w-full text-24 font-bold text-grey-dark sm:text-32">
                            {data}
                          </div>
                        </div>
                        <div key={data} className="relative">
                          <div
                            className="absolute top-[35%] right-20 z-10 inline-block rounded-full bg-opacity_4 lg:p-20"
                            onClick={() => leftScroll(index)}
                          >
                            <MdKeyboardArrowRight
                              className={`text-40 text-white group-hover:text-grey-dark lg:text-40`}
                            />
                          </div>
                          <ScrollContainer className="leftScroll w-full pb-20  xl:pb-24">
                            <NutritionSection recipes={meals} title={data} />
                          </ScrollContainer>
                          <div
                            className="absolute top-[35%] left-20 z-10 inline-block rounded-full bg-opacity_4 lg:p-20"
                            onClick={() => rightScroll(index)}
                          >
                            <MdKeyboardArrowLeft
                              className={`text-40 text-white group-hover:text-grey-dark lg:text-40`}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                </>
              )}
            </div>
          </>
        )}
      </WrapperDashboard>
    </>
  )
}

export default NutritionExamples
