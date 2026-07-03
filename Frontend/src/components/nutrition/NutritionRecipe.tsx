import Image from "next/image"
import React, { useState } from "react"

import ModalRecipe from "@/components/modal/ModalRecipe"
import { RecipeInterface } from "@/libs/interfaces"

const NutritionRecipe = ({ recipe }: { recipe: RecipeInterface }) => {
  const [open, setOpen] = useState<boolean>(false)
  return (
    <>
      <button
        className="h-full w-[327px] overflow-hidden rounded-8 bg-white shadow-sm"
        onClick={() => setOpen(!open)}
      >
        <div className="h-[240px] w-full ">
          {recipe.image && (
            <Image
              alt={recipe.image}
              className="relative h-full object-cover"
              src={recipe.image}
              fill
            />
          )}
        </div>

        <div className="w-full p-16">
          <div className="mb-8 w-full text-left text-16 font-medium text-grey-dark">
            {recipe.title}
          </div>
          <div
            className="mb-8 h-[50px] w-full overflow-hidden text-left text-14 text-grey-med"
            dangerouslySetInnerHTML={{ __html: recipe.ingredients }}
          />
          <div className="w-full text-left text-16 font-semibold text-blue">
            Show ingredients and recipe
          </div>
        </div>
      </button>
      <ModalRecipe
        handler={setOpen}
        ingredients={recipe.ingredients}
        instructions={recipe.recipe}
        open={open}
      />
    </>
  )
}

export default NutritionRecipe
