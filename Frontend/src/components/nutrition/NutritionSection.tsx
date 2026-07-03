import React from "react"
// import ScrollContainer from "react-indiana-drag-scroll"

import NutritionRecipe from "@/components/nutrition/NutritionRecipe"
import { RecipeInterface } from "@/libs/interfaces"

const NutritionSection = ({
  title,
  recipes
}: {
  title: string
  recipes: RecipeInterface[]
}) => {
  const unique = recipes.filter((element: RecipeInterface) => {
    return element.categoryName === title
  })

  return (
    <>
      <div className="relative">
        <div className="w-full pb-20  xl:pb-24">
          {recipes && recipes.length > 0 ? (
            <div className="grid w-full grid-flow-col justify-start gap-16  sm:gap-24">
              {unique.map((recipe) => (
                <NutritionRecipe key={recipe.title} recipe={recipe} />
              ))}
            </div>
          ) : (
            <div className="w-full text-16 text-grey-med">No recipes found</div>
          )}
        </div>
      </div>
    </>
  )
}

export default NutritionSection
