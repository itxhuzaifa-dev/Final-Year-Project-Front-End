"use client"

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "./ui/pagination"
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react"

type Props = {
  page: number
  pages: number
  onPageChange: (page: number) => void
}

const PaginationSelector = ({ page, pages, onPageChange }: Props) => {
  const getPageNumbers = () => {
    const pageNumbers = []
    const showEllipsisStart = page > 3
    const showEllipsisEnd = page < pages - 2

    // Always show first page
    pageNumbers.push(1)

    if (showEllipsisStart) {
      pageNumbers.push('...')
    }

    // Show pages around current page
    for (let i = Math.max(2, page - 1); i <= Math.min(pages - 1, page + 1); i++) {
      if (i !== 1 && i !== pages) {
        pageNumbers.push(i)
      }
    }

    if (showEllipsisEnd && page < pages - 1) {
      pageNumbers.push('...')
    }

    // Always show last page if there's more than one page
    if (pages > 1) {
      pageNumbers.push(pages)
    }

    return pageNumbers
  }

  const pageNumbers = getPageNumbers()

  return (
    <div className="flex justify-center">
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-2 border border-gray-100">
        <Pagination>
          <PaginationContent className="gap-1">
            {page !== 1 && (
              <PaginationItem>
                <PaginationPrevious
                  href="#"
                  onClick={(e) => {
                    e.preventDefault()
                    onPageChange(page - 1)
                  }}
                  className="rounded-xl bg-gradient-to-r from-gray-50 to-gray-100 hover:from-orange-50 hover:to-amber-50 hover:text-orange-600 border-0 transition-all duration-300 shadow-sm hover:shadow-md group"
                >
                  <ChevronLeft className="w-4 h-4 mr-1 group-hover:-translate-x-0.5 transition-transform duration-300" />
                  Previous
                </PaginationPrevious>
              </PaginationItem>
            )}

            {pageNumbers.map((number, index) => (
              <PaginationItem key={index}>
                {number === '...' ? (
                  <div className="px-3 py-2">
                    <MoreHorizontal className="w-4 h-4 text-gray-400" />
                  </div>
                ) : (
                  <PaginationLink
                    href="#"
                    onClick={(e) => {
                      e.preventDefault()
                      onPageChange(number as number)
                    }}
                    isActive={page === number}
                    className={`rounded-xl transition-all duration-300 min-w-[40px] h-[40px] font-semibold ${
                      page === number
                        ? "bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600 shadow-lg scale-110 border-0"
                        : "bg-white hover:bg-gradient-to-r hover:from-orange-50 hover:to-amber-50 hover:text-orange-600 border border-gray-200 hover:border-orange-200 shadow-sm hover:shadow-md"
                    }`}
                  >
                    {number}
                  </PaginationLink>
                )}
              </PaginationItem>
            ))}

            {page !== pages && pages > 1 && (
              <PaginationItem>
                <PaginationNext
                  href="#"
                  onClick={(e) => {
                    e.preventDefault()
                    onPageChange(page + 1)
                  }}
                  className="rounded-xl bg-gradient-to-r from-gray-50 to-gray-100 hover:from-orange-50 hover:to-amber-50 hover:text-orange-600 border-0 transition-all duration-300 shadow-sm hover:shadow-md group"
                >
                  Next
                  <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-0.5 transition-transform duration-300" />
                </PaginationNext>
              </PaginationItem>
            )}
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  )
}

export default PaginationSelector