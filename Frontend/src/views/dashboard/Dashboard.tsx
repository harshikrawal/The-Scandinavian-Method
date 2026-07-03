import React from "react"

import Nav from "@/components/nav/Nav"
import WrapperDashboard from "@/components/wrapper/WrapperDashboard"

const Dashboard = () => {
  return (
    <>
      <Nav title="Welcome," greeting />
      <WrapperDashboard>
        <div className="flex w-full justify-center p-20">Dashboard</div>
      </WrapperDashboard>
    </>
  )
}

export default Dashboard
