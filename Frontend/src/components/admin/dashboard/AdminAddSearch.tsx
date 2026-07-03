import React from "react"
import { BsPlusLg } from "react-icons/bs"

import AdminDropdown from "../general/AdminDropdown"
import AdminInput from "../general/AdminInput"

const AdminAddSearch = ({
  onAddNew,
  setSearchString,
  searchString,
  setTagFilter,
  tagFilter,
  tagsList,
  showPopupBtn,
  popupBtnTitle,
  setOpen,
  fieldsList,
  setSortField,
  sortField
}: {
  onAddNew: () => void
  searchString: string
  showPopupBtn: boolean
  popupBtnTitle?: string
  setSearchString: (searchString: string) => void
  setTagFilter: (tagFilter: string) => void
  setOpen?: (open: boolean) => void
  tagFilter: string
  tagsList: string[]
  fieldsList: string[]
  setSortField: (tagFilter: string) => void
  sortField: string
}) => {
  return (
    <div className="flex w-full flex-col gap-10 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between">
      <div className="flex flex-col gap-10  lg:flex-row">
        <div
          className="flex items-center justify-center rounded-8 bg-blue py-15 px-30 font-bold text-white"
          onClick={onAddNew}
        >
          <BsPlusLg /> &nbsp; Add New
        </div>
        {showPopupBtn && (
          <div
            className="flex items-center justify-center rounded-8 bg-blue py-15 px-30 font-bold text-white"
            onClick={() => setOpen(true)}
          >
            {popupBtnTitle}
          </div>
        )}
      </div>
      <div className="flex w-auto flex-wrap gap-10">
        <div className="w-full lg:w-250">
          <AdminDropdown handler={setSortField} options={fieldsList} placeholder={"Sort"} value={sortField} />
        </div>
        <div className="w-full lg:w-250">
          <AdminDropdown
            handler={setTagFilter}
            options={[...tagsList, "All"]}
            placeholder={"Filter"}
            value={tagFilter}
          />
        </div>
        <div className="w-full lg:w-400">
          <AdminInput handler={setSearchString} placeholder={"Search"} title={""} value={searchString} />
        </div>
      </div>
    </div>
  )
}

export default AdminAddSearch
