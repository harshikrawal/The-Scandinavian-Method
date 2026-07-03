import moment from "moment"
import React, { useEffect, useState } from "react"

import Loader from "../Loader"

import { revenue, status } from "@/api/endPoint/dashboard"
import AdminDashboardCard from "@/components/admin/dashboard/AdminDashboardCard"
import NavAdmin from "@/components/nav/NavAdmin"
import WrapperDashboard from "@/components/wrapper/WrapperDashboard"
import { useProps } from "@/contexts/PropsContext"
import { OptionInterface, StatusDataInterface } from "@/libs/interfaces"

const AdminDashboard = () => {
  const { token } = useProps()

  const [stateUsers, setStateUser] = useState<StatusDataInterface>()
  const [statConversion, setStatConversion] = useState(0)
  const [statRevenue, setStatRevenue] = useState(0)
  const [statRevenueMonth, setStatRevenueMonth] = useState(0)
  const [loading, setLoading] = useState<boolean>(false)

  const [optionRevenueMonth, setOptionRevenueMonth] = useState<OptionInterface>()

  const [revenueOptions] = useState<OptionInterface[]>([
    {
      label: "This month",
      value: "month"
    },
    {
      label: "Last month",
      value: "last-month"
    },
    {
      label: "Last 6 months",
      value: "last-6-months"
    },
    {
      label: "Last 12 months",
      value: "last-12-months"
    }
  ])

  useEffect(() => {
    onLoad()
    getRevenue("this-year")
  }, [])

  useEffect(() => {
    getRevenue(optionRevenueMonth?.value)
  }, [optionRevenueMonth])

  const onLoad = async () => {
    setLoading(true)
    const result = await status(token)
    if (result && result.status) {
      setStateUser(result.data)
      let conversionRate = ((result?.data?.totalPaidUserCount.length / result?.data?.totalUserCount) * 100).toFixed(2)
      setStatConversion(parseFloat(conversionRate))
    }
    setLoading(false)
  }

  const getRevenue = async (time: string) => {
    setLoading(true)
    let startTime: string = moment().startOf("month").format("X")
    let endTime: string = moment().format("X")

    if (time === "this-year") {
      startTime = moment().startOf("year").format("X")
    }
    if (time === "month") {
      startTime = moment().startOf("month").format("X")
    }
    if (time === "last-month") {
      startTime = moment().subtract(1, "months").startOf("month").format("X")
      endTime = moment().subtract(1, "months").endOf("month").format("X")
    }
    if (time === "last-6-months") {
      startTime = moment().subtract(6, "months").startOf("month").format("X")
    }
    if (time === "last-12-months") {
      startTime = moment().subtract(12, "months").startOf("month").format("X")
    }
    const result = await revenue(startTime, endTime, token)
    if (result && result.status) {
      time === "this-year" ? setStatRevenue(result.data) : setStatRevenueMonth(result.data)
    }
    setLoading(false)
  }

  return (
    <>
      <NavAdmin title={"Dashboard"} />
      <WrapperDashboard>
        {loading ? (
          <Loader />
        ) : (
          <div className="grid w-full grid-cols-1 gap-30 sm:gap-40 sm:p-10 md:gap-50 md:p-20 lg:gap-64">
            <div className="grid w-full grid-cols-1 gap-20 sm:gap-24">
              <div className="w-full text-24 font-bold text-grey-dark sm:text-32 md:text-40">Statistics</div>
              <div className="grid w-full grid-cols-1 gap-16 sm:gap-24 lg:grid-cols-3">
                <AdminDashboardCard text={"Total user count"} title={stateUsers?.totalUserCount | 0} />
                <AdminDashboardCard text={"Paid users"} title={stateUsers?.totalPaidUserCount.length | 0} />
                <AdminDashboardCard text={"Conversion"} title={`${statConversion}%`} />
              </div>
            </div>
            <div className="grid w-full grid-cols-1 gap-20 sm:gap-24">
              <div className="w-full text-24 font-bold text-grey-dark sm:text-32 md:text-40">Revenue</div>
              <div className="grid w-full grid-cols-1 gap-16 sm:gap-24 lg:grid-cols-2">
                <AdminDashboardCard
                  text={"Total Revenue This Year"}
                  title={`$${(Math.round(statRevenue) / 100).toFixed(2)}`}
                />
                <AdminDashboardCard
                  handler={setOptionRevenueMonth}
                  options={revenueOptions}
                  text={"Monthly Revenue"}
                  title={`$${(Math.round(statRevenueMonth) / 100).toFixed(2)}`}
                  value={optionRevenueMonth}
                />
              </div>
            </div>
          </div>
        )}
      </WrapperDashboard>
    </>
  )
}

export default AdminDashboard
