import React from "react"

const NutritionText = ({ text }: { text: string }) => {
  return (
    <>
      <div className="w-full text-14 text-grey-med sm:text-16">{text}</div>
    </>
  )
}

export default NutritionText
