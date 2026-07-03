import React from "react"

const Wrapper = ({ children, open }: { children: JSX.Element; open: boolean }) => {
  return <>{open ? children : ""}</>
}

export default Wrapper
