import Link from "next/link"
import React, { useEffect, useState } from "react"
import { useCookies } from "react-cookie"

import Loader from "../Loader"

import { getUserData } from "@/api/endPoint/dashboard"
import Nav from "@/components/nav/Nav"
import ProfileCalendar from "@/components/profile/ProfileCalendar"
import ProfileEdit from "@/components/profile/ProfileEdit"
// import ProfilePosture from "@/components/profile/ProfilePosture"
import ProfileReport from "@/components/profile/ProfileReport"
import ProfileReportAfter30 from "@/components/profile/ProfileReportAfter30"
import ProfileReportAfter60 from "@/components/profile/ProfileReportAfter60"
import ProfileReportAfter90 from "@/components/profile/ProfileReportAfter90"
import WrapperDashboard from "@/components/wrapper/WrapperDashboard"
import { useProps } from "@/contexts/PropsContext"
import { URL } from "@/libs/constants"
import { ProfileTabType } from "@/libs/enums"
import { UserInterface } from "@/libs/interfaces"

const Profile = () => {
  const { token } = useProps()
  const [cookies] = useCookies(["token", "user"])

  const [edit, setEdit] = useState(false)

  const [active, setActive] = useState<ProfileTabType>(ProfileTabType.Calendar)

  const [tabs] = useState([
    {
      title: "Calendar",
      type: ProfileTabType.Calendar
    },
    // {
    //   title: "Postural",
    //   type: ProfileTabType.Postural
    // },
    {
      title: "Report 1",
      type: ProfileTabType.Report1
    },
    {
      title: "Report 2",
      type: ProfileTabType.Report2
    },
    {
      title: "Report 3",
      type: ProfileTabType.Report3
    },
    {
      title: "Report 4",
      type: ProfileTabType.Report4
    }
  ])

  const [loading, setLoading] = useState<boolean>(false)
  const [userData, setUserData] = useState<UserInterface>()

  useEffect(() => {
    onLoad()
  }, [])

  const onLoad = async () => {
    setLoading(true)
    const result = await getUserData(cookies?.user?.id, token)
    if (result && result.data) {
      setUserData(result.data)
    }
    setLoading(false)
  }

  return (
    <>
      <Nav
        side={
          <Link className="text-18 font-bold text-white" href={URL.LOGOUT}>
            Logout
          </Link>
        }
        title={"Profile"}
      />
      <WrapperDashboard>
        {edit ? (
          <ProfileEdit
            data={userData}
            getUserData={onLoad}
            handlerEdit={setEdit}
          />
        ) : (
          <div className="grid w-full grid-cols-1 items-start gap-40 sm:p-20 md:gap-50 lg:p-30 xl:grid-cols-2">
            {loading ? (
              <Loader />
            ) : (
              <>
                <div className="grid w-full grid-cols-1 gap-24 sm:gap-36">
                  <div className="grid w-full grid-cols-1 gap-20 sm:gap-24">
                    <div className="grid w-full grid-cols-[1fr,auto] items-center gap-20 sm:gap-24">
                      <div className="flex w-full items-center">
                        <div className="grid w-full grid-cols-1 gap-2">
                          <div className="w-full truncate overflow-ellipsis text-24 font-bold text-grey-dark sm:text-32">
                            {userData?.firstName}&nbsp;{userData?.lastName}
                          </div>
                          <div className="w-full text-14 text-grey-med sm:text-16">
                            {userData?.age} years old
                          </div>
                        </div>
                      </div>
                      <div className="flex h-44 items-center rounded-4 bg-blue-light px-20 text-16 font-bold text-white sm:h-48 sm:text-18">
                        Stage 1
                      </div>
                    </div>
                    <div className="w-full truncate overflow-ellipsis  text-grey-dark ">
                      <p className="text-18 font-bold"> User BMI</p>
                      <p className="text-15 mt-4 font-medium">
                        Height&nbsp; = &nbsp;
                        <span className="font-normal  text-grey-med ">
                          {userData?.bmiData?.height}{" "}
                          {userData?.bmiData?.unit.split("&")[1].trim()}
                        </span>
                      </p>
                      <p className="text-15 font-medium">
                        Weight&nbsp; = &nbsp;
                        <span className="font-normal  text-grey-med ">
                          {userData?.bmiData?.weight}{" "}
                          {userData?.bmiData?.unit.split("&")[0].trim()}
                        </span>
                      </p>
                      <p className="text-15 font-medium">
                        BMI&nbsp; = &nbsp;
                        <span className="font-normal text-grey-med ">
                          {userData?.bmiData?.BMI}
                        </span>
                      </p>
                      <p className="text-15 font-medium">
                        Category&nbsp; = &nbsp;
                        <span className="font-normal text-grey-med ">
                          {userData?.bmiData?.category}
                        </span>
                      </p>
                    </div>
                    <button
                      className="tr flex h-48 w-full items-center justify-center rounded-8 border-1 border-grey-med text-16 font-medium text-grey-dark hover:bg-white"
                      onClick={() => setEdit((currEdit) => !currEdit)}
                    >
                      Edit profile
                    </button>
                  </div>
                  {/* <div className="grid w-full grid-cols-1 gap-12 sm:grid-cols-[3fr,2fr] sm:gap-24">
                <div className="w-full rounded-8 bg-white py-12 px-16 shadow-sm">
                  <div className="w-full text-18 font-semibold text-grey-dark sm:text-20">One time payment</div>
                  <div className="text-14 text-grey-med-2 sm:text-16">Subscription plan</div>
                </div>
                <div className="w-full rounded-8 bg-white py-12 px-16 shadow-sm">
                  <div className="w-full text-18 font-semibold text-grey-dark sm:text-20">95%</div>
                  <div className="text-14 text-grey-med-2 sm:text-16">Completion rate</div>
                </div>
              </div> */}
                </div>
                <div className="grid w-full grid-cols-1 gap-20 sm:gap-30 md:gap-40">
                  <div className="item-center flex w-full justify-start gap-20 border-b-1 border-grey-light sm:gap-24">
                    {tabs.map((tab) => (
                      <button
                        key={tab.title}
                        className={`tr -mb-1 border-b-2 pb-8 text-16 font-semibold ${
                          tab.type === active
                            ? "border-blue text-blue"
                            : "border-transparent text-grey-med"
                        }`}
                        onClick={() => setActive(tab.type)}
                      >
                        {tab.title}
                      </button>
                    ))}
                  </div>
                  <div className="grid w-full grid-cols-1 gap-24 rounded-16 border-1 border-grey-light bg-white p-24">
                    {
                      {
                        [ProfileTabType.Calendar]: <ProfileCalendar />,
                        // [ProfileTabType.Postural]: <ProfilePosture />,
                        [ProfileTabType.Report1]: <ProfileReport />,
                        [ProfileTabType.Report2]: (
                          <DisabledButton
                            date={userData?.exerciseStartDate}
                            days={30}
                          >
                            <ProfileReportAfter30 />
                          </DisabledButton>
                        ),
                        [ProfileTabType.Report3]: (
                          <DisabledButton
                            date={userData?.exerciseStartDate}
                            days={60}
                          >
                            <ProfileReportAfter60 />
                          </DisabledButton>
                        ),
                        [ProfileTabType.Report4]: (
                          <DisabledButton
                            date={userData?.exerciseStartDate}
                            days={90}
                          >
                            <ProfileReportAfter90 />
                          </DisabledButton>
                        )
                      }[active]
                    }
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </WrapperDashboard>
    </>
  )
}

export const DisabledButton = ({ children, days, date }) => {
  const difference = Math.floor(
    Math.abs(new Date(date).getTime() - new Date().getTime()) / 86400000
  )
  return (
    <>
      {difference > days ? (
        children
      ) : (
        <p className="text-center">
          You will be able to generate the new report after{" "}
          {new Date(
            new Date().getTime() + (days - difference) * 24 * 60 * 60 * 1000
          ).toLocaleDateString()}
        </p>
      )}
    </>
  )
}

export default Profile
