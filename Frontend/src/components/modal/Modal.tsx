import React from "react"

const Modal = ({
  children,
  open,
  handler
}: {
  children: JSX.Element
  open: boolean
  handler: (value: boolean) => void
}) => {
  return (
    <>
      {open ? (
        <div className="fixed top-0 left-0 z-20 flex h-full w-full items-center justify-center p-20">
          <button
            className="absolute top-0 left-0 h-full w-full bg-black/10 backdrop-blur-[10px]"
            onClick={() => handler(!open)}
          ></button>
          <div className="relative max-h-full w-[500px] max-w-full overflow-scroll rounded-8 bg-white shadow-sm">
            {children}
          </div>
        </div>
      ) : (
        ""
      )}
    </>
  )
}

export default Modal
