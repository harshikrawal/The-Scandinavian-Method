import React from "react"

import Modal from "@/components/modal/Modal"

const ModalRecipe = ({
  open,
  handler,
  ingredients,
  instructions
}: {
  open: boolean
  handler: (value: boolean) => void
  ingredients: string
  instructions: string
}) => {
  return (
    <>
      <Modal handler={handler} open={open}>
        <div className="grid w-full grid-cols-1 gap-24 py-20 px-30">
          <div className="grid w-full grid-cols-1 gap-16">
            <div className="w-full text-32 font-bold text-grey-dark">Ingredients</div>
            <div className="w-full list-disc pl-18" dangerouslySetInnerHTML={{ __html: ingredients }} />
          </div>
          <div className="grid w-full grid-cols-1 gap-16">
            <div className="w-full text-32 font-bold text-grey-dark">Recipe</div>
            <div className="w-full list-disc pl-18" dangerouslySetInnerHTML={{ __html: instructions }} />
          </div>
        </div>
      </Modal>
    </>
  )
}

export default ModalRecipe
