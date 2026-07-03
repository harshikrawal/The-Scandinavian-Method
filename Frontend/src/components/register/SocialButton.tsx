import React from "react"

const SocialButton = ({ icon, title }: { icon: JSX.Element; title: string }) => {
  return (
    <button
      className="tr relative flex h-56 min-w-[340px] items-center justify-center gap-8 rounded-8 border-1 border-grey-light bg-white px-16 hover:bg-grey-light"
      type="button"
    >
      {icon}
      <div className="text-16 text-grey-dark"></div>
      {title}
    </button>
  )
}

export default SocialButton
