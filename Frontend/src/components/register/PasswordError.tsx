import React from "react"

const PasswordError = () => {
  return (
    <ul className="w-full list-disc pl-18">
      <li className="text-14 text-grey-dark">
        Must be at least{" "}
        <span className="text-14 font-medium">8 characters long</span>
      </li>
      <li className="text-14 text-grey-dark">
        Must contain combination of{" "}
        <span className="text-14 font-medium">letters and numbers</span>
      </li>
    </ul>
  )
}

export default PasswordError
