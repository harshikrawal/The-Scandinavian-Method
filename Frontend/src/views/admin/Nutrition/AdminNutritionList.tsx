import Image from "next/image"
import React from "react"
import { AiFillEdit } from "react-icons/ai"
import { RiDeleteBinFill } from "react-icons/ri"

const AdminNutritionList = ({
  exerciseList,
  onEdit,
  onDelete
}: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  exerciseList: any[]
  onEdit: (id: string) => void
  onDelete: (id: string) => void
}) => {
  return (
    <div className="flex w-full flex-col flex-wrap overflow-x-auto">
      <div className="flex justify-evenly gap-20 rounded-t-8 border-1 border-grey-light bg-blue-50 p-20 text-center">
        <div className="w-[80px] text-grey-med"></div>
        <div className="w-[80px] text-grey-med">Meals</div>
        <div className="w-[80px] text-grey-med">Meal Type </div>
        <div className="w-[100px] text-grey-med">Name</div>
        <div className="w-[80px] text-grey-med">Category</div>
        {/* <div className="w-[120px] truncate text-grey-med">Ingredients</div> */}
        <div className="w-[150px] truncate text-grey-med">Nutrition</div>
        <div className="w-[120px] text-grey-med">Actions</div>
      </div>
      {exerciseList && exerciseList.length === 0 && (
        <div className="m-20 flex text-18 font-bold text-blue md:justify-center">No Data Found</div>
      )}
      {exerciseList &&
        exerciseList.map((data) => (
          <div key={data?._id} className="flex justify-evenly gap-20 border-b-1 border-grey-light bg-white p-13">
            <div className="w-[80px] text-center text-grey-med">
              {data?.image && (
                <div className="w-90 overflow-hidden rounded-8 sm:block">
                  <div className="bg-dark-2 aspect-w-16 aspect-h-9 w-full bg-grey-med">
                    <Image alt="image" className="w-auto object-cover" src={data?.image} fill />
                  </div>
                </div>
              )}
            </div>
            <div className="w-[80px] text-center text-grey-med">{data?.meal}</div>
            <div
              className="textEditorHTML w-[80px] text-center text-grey-med"
              dangerouslySetInnerHTML={{ __html: data?.mealType }}
            />
            <div className="w-[100px] text-center text-grey-med">{data?.title}</div>
            <div className="w-[80px] text-center text-grey-med">{data?.categoryName}</div>

            <div className="w-[150px] text-center text-grey-med">{data?.nutrition}</div>
            <div className="flex w-[120px] justify-center gap-10">
              <span onClick={() => onEdit(data?._id)}>
                <AiFillEdit className="cursor-pointer text-22 text-blue" />
              </span>
              <span onClick={() => onDelete(data?._id)}>
                <RiDeleteBinFill className="cursor-pointer text-22 text-red" />
              </span>
            </div>
          </div>
        ))}
    </div>
  )
}

export default AdminNutritionList
