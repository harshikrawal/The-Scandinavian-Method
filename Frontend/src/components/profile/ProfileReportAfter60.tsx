import html2canvas from "html2canvas"
import jsPdf from "jspdf"
import { useRouter } from "next/router"
import React, { useEffect, useRef, useState } from "react"
import { useCookies } from "react-cookie"

import { getUserData } from "@/api/endPoint/dashboard"
import { reportBlock } from "@/api/endPoint/financial"
import { useProps } from "@/contexts/PropsContext"
import { URL } from "@/libs/constants"
import { ReportInterface, UserInterface } from "@/libs/interfaces"
import Loader from "@/src/views/Loader"

const ProfileReportAfter60 = () => {
  const { token } = useProps()
  const router = useRouter()

  const ref = useRef()
  const [cookies] = useCookies(["token", "user"])

  const [loading, setLoading] = useState<boolean>(false)
  const [reportData, setReportData] = useState<ReportInterface>()
  const [userData, setUserData] = useState<UserInterface>()
  const [isReportGenerated, setIsReportGenerated] = useState(false)

  useEffect(() => {
    // eslint-disable-next-line no-extra-semi
    ;(async function foo() {
      setLoading(true)
      const userData = await getUserData(cookies?.user?.id, token)
      if (userData && userData.data) {
        setUserData(userData.data)
      }
      const result = await reportBlock(token)
      if (result && result?.data?.user.reportBlockAfter60Days) {
        let data: ReportInterface | undefined[] = []
        for (const reportData in result.data.user.reportBlockAfter60Days) {
          data.push(result.data.user.reportBlockAfter60Days[reportData])
        }
        setReportData(data as unknown as ReportInterface)
        setIsReportGenerated(true)
      } else {
        setIsReportGenerated(false)
      }
      setLoading(false)
    })()
  }, [])

  // ***************** SAVE PDF FUNCTION START *****************
  const savePDF = (invoiceElement, setLoading) => {
    setLoading(true)
    html2canvas(invoiceElement?.current, { scale: 3 }).then((canvas) => {
      setLoading(false)
      const imageGeneratedFromTemplate = canvas.toDataURL("image/png")
      const fileWidth = 300
      const generatedImageHeight = (canvas.height * fileWidth) / canvas.width

      let page = [fileWidth + 20, generatedImageHeight + 20]
      const PDF = new jsPdf({
        orientation: "p",
        unit: "mm",
        format: page,
        compress: true
      })

      PDF.addImage(
        imageGeneratedFromTemplate,
        "PNG",
        8,
        5,
        fileWidth,
        generatedImageHeight,
        undefined,
        "FAST"
      )
      PDF.save("Report.pdf") // code for download
    })
  }
  // ***************** SAVE PDF FUNCTION END *****************

  return (
    <>
      {loading ? (
        <Loader />
      ) : isReportGenerated ? (
        <div className="w-full">
          <div ref={ref}>
            <div className="mb-16 w-full text-32 font-bold text-blue sm:text-40">
              Report
            </div>
            {/* <div className="mb-48 w-full rounded-8 bg-blue-light-2/20 p-16 text-12 text-grey-dark sm:text-14">
              The main problem is that Migraine is a syndrome defined by a collection of symptoms. The underlying causes
              of migraine are not the same in every person.
              <br />
              <br />
              There are several things we will aim to improve with the program. Your overall score is very high in most of
              the triggers we are focusing on, you are also in the danger of developing Diabetes Type 2.
               </div> */}
            <div className="mb-28 w-full text-16 font-bold text-grey-med sm:text-20">
              The evaluation form identified the following:
            </div>

            <div className="mb-14 w-full">
              <h2 className="mb-10 text-18 font-bold text-black sm:text-24">
                Body
              </h2>
              {reportData
                ?.filter((word) => word.title === "Body")
                ?.map((val) => (
                  <div
                    key={val.text}
                    className="w-full text-14 text-grey-dark sm:text-16"
                  >
                    <ul className="ml-20">
                      <li className="list-disc">{val.text}</li>
                    </ul>
                  </div>
                ))}
            </div>

            <div className="mb-14 w-full">
              <h2 className="mb-10 text-18 font-bold text-black sm:text-24">
                BMI
              </h2>

              <div className="w-full text-14 text-grey-dark sm:text-16">
                <ul className="ml-20">
                  <li className="list-disc">
                    Height - {userData?.bmiData?.height}{" "}
                    {userData?.bmiData?.unit.split("&")[1].trim()}
                  </li>
                  <li className="list-disc">
                    Weight - {userData?.bmiData?.weight}{" "}
                    {userData?.bmiData?.unit.split("&")[0].trim()}
                  </li>
                  <li className="list-disc">BMI - {userData?.bmiData?.BMI}</li>
                  <li className="list-disc">
                    Category - {userData?.bmiData?.category}
                  </li>
                </ul>
              </div>
            </div>

            <div className="mb-14 w-full ">
              <h2 className="mb-10 text-18 font-bold text-black sm:text-24">
                Exercise
              </h2>

              {reportData
                ?.filter((word) => word.title === "Exercise")
                ?.map((val) => (
                  <div
                    key={val.text}
                    className="w-full text-14 text-grey-dark sm:text-16"
                  >
                    <ul className="ml-20">
                      <li className="list-disc">{val.text}</li>
                    </ul>
                  </div>
                ))}
            </div>

            <div className="mb-14 w-full">
              <h2 className="mb-10 text-18 font-bold text-black sm:text-24">
                Mind
              </h2>
              {reportData
                ?.filter((word) => word.title === "Mind")
                ?.map((val) => (
                  <div
                    key={val.text}
                    className="w-full text-14 text-grey-dark sm:text-16"
                  >
                    <ul className="ml-20">
                      <li className="list-disc">{val.text}</li>
                    </ul>
                  </div>
                ))}
            </div>

            <div className="mb-14 w-full ">
              <h2 className="mb-10 text-18 font-bold text-black sm:text-24">
                Nutrition
              </h2>
              {reportData
                ?.filter((word) => word.title === "Nutrition")
                ?.map((val) => (
                  <>
                    <div
                      key={val.text}
                      className="w-full text-14 text-grey-dark sm:text-16"
                    >
                      <ul className="ml-20">
                        <li className="list-disc">{val.text}</li>
                      </ul>
                    </div>
                  </>
                ))}
            </div>
            <br />
          </div>
          <div>
            {reportData && (
              <button
                className="tr flex h-48 w-full items-center justify-center rounded-8 bg-blue-dark font-semibold text-white hover:bg-blue"
                onClick={() => savePDF(ref, setLoading)}
              >
                Download full report
              </button>
            )}
          </div>
        </div>
      ) : (
        <button
          className="tr flex h-48 w-full items-center justify-center rounded-8 bg-blue-dark font-semibold text-white hover:bg-blue"
          onClick={() => router.push(URL.ASSESSMENT.BASE + "?days=60")}
        >
          Click here to generate a report
        </button>
      )}
    </>
  )
}

export default ProfileReportAfter60
