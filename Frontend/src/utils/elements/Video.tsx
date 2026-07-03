import React from "react"

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Video = ({ src }: { src?: any }) => {
  return (
    <>
      <div className="w-full overflow-hidden rounded-8 sm:block">
        <div className="bg-dark-2 aspect-w-16 aspect-h-9 w-full bg-grey-med">
          <button className="flex h-full w-full items-center justify-center">
            {/* <Play className="h-56 w-56" /> */}
            <video controls>
              <source src={src} />
              Your browser does not support the video tag.
            </video>
          </button>
        </div>
      </div>
    </>
  )
}

export default Video
