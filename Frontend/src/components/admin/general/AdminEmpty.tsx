import React from "react"

const AdminEmpty = ({ title }: { title: string }) => {
  return (
    <>
      <div className="flex w-full items-center justify-center py-100 text-20 font-medium text-grey-dark sm:text-24 lg:h-full lg:py-0">
        {title}
      </div>
    </>
  )
}

export default AdminEmpty
