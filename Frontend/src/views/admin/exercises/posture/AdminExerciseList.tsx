import React from "react"
import { AiFillEdit } from "react-icons/ai"
import { RiDeleteBinFill } from "react-icons/ri"

import { ExerciseListInterface } from "@/libs/interfaces"
import Video from "@/src/utils/elements/Video"

const AdminExerciseList = ({
  exerciseList,
  onEdit,
  onDelete
}: {
  exerciseList: ExerciseListInterface[]
  onEdit: (id: string) => void
  onDelete: (id: string) => void
}) => {
  return (
    <div className="flex w-full flex-col flex-wrap overflow-x-auto">
      <div className="flex justify-between gap-20 rounded-t-8 border-1 border-grey-light bg-blue-50 p-20 text-center">
        <div className="w-[120px] text-grey-med">Phases</div>
        <div className="w-[120px] text-grey-med"></div>
        <div className="w-[120px] truncate text-grey-med">Tag</div>
        <div className="w-[150px] truncate text-grey-med">Title</div>
        <div className="w-[calc(100%-510px)] truncate text-grey-med">Description</div>
        <div className="w-[120px] text-grey-med">Actions</div>
      </div>
      {exerciseList && exerciseList.length === 0 && (
        <div className="m-20 flex text-18 font-bold text-blue md:justify-center">No Data Found</div>
      )}
      {exerciseList &&
        exerciseList.map((data) => (
          <div key={data?._id} className="flex justify-between gap-20 border-b-1 border-grey-light bg-white p-13">
            <div className="w-[120px] text-center text-grey-med">
              {data?.day?.map((v) => {
                return <div key={v}>{v}</div>
              })}
            </div>
            <div className="w-[120px] text-center text-grey-med">{data?.video ? <Video src={data?.video} /> : ""}</div>
            <div className="w-[120px] text-center text-grey-med">
              {data?.tag?.map((t) => {
                return <div key={t}>{t.title || t}</div>
              })}
            </div>
            <div className="w-[150px] text-center text-grey-med">{data?.title}</div>
            <div className="w-[calc(100%-510px)] text-center text-grey-med">{data?.description}</div>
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

export default AdminExerciseList
