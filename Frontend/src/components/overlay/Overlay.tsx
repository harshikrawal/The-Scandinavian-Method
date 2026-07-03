import React from "react"

const Overlay = ({
  title,
  text,
  icon,
  button
}: {
  title: string
  text: string
  icon?: JSX.Element
  button?: JSX.Element
}) => {
  return (
    <>
      <div className="flex w-full justify-center">
        <div className="w-[336px] max-w-full">
          {icon ? <div className="mb-24 flex h-80 w-full justify-center ">{icon}</div> : ""}
          <div className="mb-24 grid w-full grid-cols-1 gap-16">
            <div className="w-full text-center text-32 font-bold text-blue">{title}</div>
            <div className="w-full text-center text-16 text-grey-dark">{text}</div>
          </div>
          {button ?? ""}
        </div>
      </div>
    </>
  )
}

export default Overlay
