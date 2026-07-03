import Image from "next/image"
import React, { useState, useEffect } from "react"

import { searchStressManagement } from "@/api/endPoint/stress"
import Nav from "@/components/nav/Nav"
import StressBox from "@/components/stress/StressBox"
import WrapperDashboard from "@/components/wrapper/WrapperDashboard"
import { useProps } from "@/contexts/PropsContext"
import { UserStressManagementInterface } from "@/libs/interfaces"
import Loading from "@/public/img/loading.svg"
import Video from "@/utils/elements/Video"

const Stress = () => {
  const { token } = useProps()

  const [loading, setLoading] = useState<boolean>(false)
  const [stressList, setStressList] = useState<UserStressManagementInterface[]>([])
  const [visibleCount, setVisibleCount] = useState<number>(9)

  useEffect(() => {
    getStress()
  }, [])

  const getStress = async () => {
    setLoading(true)
    const result = await searchStressManagement("1", "100", "", "", "", "", token)
    if (result && result.status) {
      setStressList(result.data)
    }
    setLoading(false)
  }

  const uniqueCategory = []
  stressList.forEach((element) => {
    const isDuplicate = uniqueCategory.includes(element.categoryName)
    if (!isDuplicate) {
      uniqueCategory.push(element.categoryName)
    }
  })

  const showMore = () => {
    setVisibleCount((prevCount) => prevCount + 9)
  }

  return (
    <>
      <Nav title={"Stress management"} />
      <WrapperDashboard>
        {loading ? (
          <div className="flex h-[50vh] items-center justify-center">
            <Loading className="h-40 w-40 animate-spin" />
          </div>
        ) : (
          <div className="flex w-full justify-center sm:py-20">
            <div className="grid w-full max-w-6xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {uniqueCategory &&
                uniqueCategory.slice(0, visibleCount).map((val) => {
                  const filterData = stressList.filter((one) => one.categoryName === val)
                  return (
                    <div key={val}>
                      <StressBox title={val}>
                        {filterData.map((data) => (
                          <div key={data.categoryId} className="mb-4 p-14 border rounded-lg shadow-md bg-white">
                            <h3 className="text-lg font-bold mb-2">{data.title}</h3>
                            {data.image && (
                              <div className="relative w-full h-48">
                                <Image
                                  alt={"stress api"}
                                  className="rounded-lg"
                                  layout="fill"
                                  objectFit="cover"
                                  src={data.image}
                                />
                              </div>
                            )}
                            {data.video && <Video src={data.video} />}
                            <div
                              className="text-sm text-gray-700 mt-2"
                              dangerouslySetInnerHTML={{ __html: data.description }}
                            />
                          </div>
                        ))}
                      </StressBox>
                    </div>
                  )
                })}
              {visibleCount < uniqueCategory.length && (
                <button className="self-center mt-4 text-blue-500" onClick={showMore}>
                  Show more
                </button>
              )}
            </div>
          </div>
        )}
      </WrapperDashboard>
    </>
  )
}

export default Stress
