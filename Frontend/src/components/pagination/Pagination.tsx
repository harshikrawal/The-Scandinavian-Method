import React from "react"

export interface Props {
  page: number
  totalPages: number
  perPage: number
  total: number
  handlePagination: (page: number) => void
}
export const PaginationComponent: React.FC<Props> = ({ page, totalPages, perPage, total, handlePagination }) => {
  let start = page - 1 + "1"
  let end = page * perPage
  return (
    <div className="flex flex-wrap items-center justify-end gap-5 pt-20">
      <div className="mr-10 font-bold text-gray-500">
        {page === 1 ? 1 : start}-{end > total ? total : end} Result of {total}
      </div>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((elementInArray, index) => (
        <div
          key={elementInArray}
          className={`flex h-40 w-40 items-center justify-center rounded-4 border-1 border-grey-light bg-white text-center ${
            page === index + 1 ? "bg-grey-light" : "cursor-pointer bg-white"
          }`}
          onClick={() => (page !== index + 1 ? handlePagination(index + 1) : "")}
        >
          {index + 1}
        </div>
      ))}
    </div>
  )
}
export const Pagination = PaginationComponent
