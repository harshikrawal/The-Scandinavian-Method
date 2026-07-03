import React from "react"

const AdminButtonSave = () => {
  return (
    <button
      className="flex h-48 items-center justify-center rounded-8 bg-blue-dark px-30 text-16 text-white hover:bg-blue focus:text-blue-700 focus:ring-2 focus:ring-blue-700"
      type="button"
      disabled
    >
      <svg className="h-20 w-20 animate-spin stroke-white" viewBox="0 0 256 256">
        <line strokeLinecap="round" strokeLinejoin="round" strokeWidth="24" x1="128" x2="128" y1="32" y2="64"></line>
        <line
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="24"
          x1="195.9"
          x2="173.3"
          y1="60.1"
          y2="82.7"
        ></line>
        <line strokeLinecap="round" strokeLinejoin="round" strokeWidth="24" x1="224" x2="192" y1="128" y2="128"></line>
        <line
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="24"
          x1="195.9"
          x2="173.3"
          y1="195.9"
          y2="173.3"
        ></line>
        <line strokeLinecap="round" strokeLinejoin="round" strokeWidth="24" x1="128" x2="128" y1="224" y2="192"></line>
        <line
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="24"
          x1="60.1"
          x2="82.7"
          y1="195.9"
          y2="173.3"
        ></line>
        <line strokeLinecap="round" strokeLinejoin="round" strokeWidth="24" x1="32" x2="64" y1="128" y2="128"></line>
        <line
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="24"
          x1="60.1"
          x2="82.7"
          y1="60.1"
          y2="82.7"
        ></line>
      </svg>
      &nbsp; Loading...
    </button>
  )
}

export default AdminButtonSave
