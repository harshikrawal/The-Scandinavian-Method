import Image from "next/image"
import React from "react"

const ProfilePostureItem = ({ index }: { index: number }) => {
  return (
    <>
      <div className="w-full">
        <div className="aspect-w-9 aspect-h-16 mb-8 w-full overflow-hidden rounded-8 bg-grey-light">
          {Math.random() > 0.5 ? (
            <Image alt="" className="absolute top-0 left-0 h-full w-full rounded-8" src={""} fill />
          ) : (
            <div className="absolute top-0 left-0 flex h-full w-full items-center justify-center p-20 text-14 text-grey-dark">
              {index === 1
                ? "Stage 1 is available"
                : `Stage ${index} will be updated when you finish stage ${index - 1}.`}
            </div>
          )}
        </div>
        <div className="w-full text-14 text-grey-dark">Stage {index}</div>
      </div>
    </>
  )
}

export default ProfilePostureItem
