import React from "react"

const NutritionSectionTitle = ({ title }: { title: string }) => {
  return (
    <>
      <div className="w-full text-24 font-medium text-blue-dark sm:text-32">{title}</div>
    </>
  )
}

export default NutritionSectionTitle
