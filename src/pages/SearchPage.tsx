"use client"

import { useSearchRestaurants } from "@/api/RestaurantApi"
import CuisineFilter from "@/components/CuisineFilter"
import PaginationSelector from "@/components/PaginationSelector"
import SearchBar, { type SearchForm } from "@/components/SearchBar"
import SearchResultCard from "@/components/SearchResultCard"
import SearchResultInfo from "@/components/SearchResultInfo"
import SortOptionDropdown from "@/components/SortOptionDropdown"
import { useState } from "react"
import { useParams } from "react-router-dom"
import { Skeleton } from "@/components/ui/skeleton"
import { Card } from "@/components/ui/card"

export type SearchState = {
  searchQuery: string
  page: number
  selectedCuisines: string[]
  sortOption: string
}

const SearchPage = () => {
  const { city } = useParams()
  const [searchState, setSearchState] = useState<SearchState>({
    searchQuery: "",
    page: 1,
    selectedCuisines: [],
    sortOption: "bestMatch",
  })

  const [isExpanded, setIsExpanded] = useState<boolean>(false)

  const { results, isLoading } = useSearchRestaurants(searchState, city)

  const setSortOption = (sortOption: string) => {
    setSearchState((prevState) => ({
      ...prevState,
      sortOption,
      page: 1,
    }))
  }

  const setSelectedCuisines = (selectedCuisines: string[]) => {
    setSearchState((prevState) => ({
      ...prevState,
      selectedCuisines,
      page: 1,
    }))
  }

  const setPage = (page: number) => {
    setSearchState((prevState) => ({
      ...prevState,
      page,
    }))
  }

  const setSearchQuery = (searchFormData: SearchForm) => {
    setSearchState((prevState) => ({
      ...prevState,
      searchQuery: searchFormData.searchQuery,
      page: 1,
    }))
  }

  const resetSearch = () => {
    setSearchState((prevState) => ({
      ...prevState,
      searchQuery: "",
      page: 1,
    }))
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
            {/* Sidebar Skeleton */}
            <div className="space-y-6">
              <Card className="p-6 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
                <Skeleton className="h-6 w-32 mb-4" />
                <div className="space-y-3">
                  {[...Array(7)].map((_, i) => (
                    <Skeleton key={i} className="h-10 w-full rounded-full" />
                  ))}
                </div>
              </Card>
            </div>

            {/* Main Content Skeleton */}
            <div className="space-y-6">
              <Skeleton className="h-16 w-full rounded-2xl" />
              <div className="flex justify-between items-center">
                <Skeleton className="h-6 w-48" />
                <Skeleton className="h-10 w-40" />
              </div>
              <div className="space-y-6">
                {[...Array(5)].map((_, i) => (
                  <Card key={i} className="p-6 shadow-lg border-0">
                    <div className="grid lg:grid-cols-[2fr_3fr] gap-6">
                      <Skeleton className="h-32 w-full rounded-xl" />
                      <div className="space-y-4">
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                        <div className="flex gap-4">
                          <Skeleton className="h-4 w-20" />
                          <Skeleton className="h-4 w-24" />
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!results?.data || !city) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 flex items-center justify-center">
        <Card className="p-12 text-center shadow-2xl border-0 bg-white/90 backdrop-blur-sm">
          <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-orange-400 to-amber-500 rounded-full flex items-center justify-center">
            <span className="text-3xl">🍽️</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">No Results Found</h2>
          <p className="text-gray-600">Try adjusting your search criteria or explore different cuisines.</p>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
          {/* Enhanced Sidebar */}
          <div className="space-y-6">
            <Card className="p-6 shadow-lg border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
              <CuisineFilter
                selectedCuisines={searchState.selectedCuisines}
                onChange={setSelectedCuisines}
                isExpanded={isExpanded}
                onExpandedClick={() => setIsExpanded((prevIsExpanded) => !prevIsExpanded)}
              />
            </Card>
          </div>

          {/* Enhanced Main Content */}
          <div className="space-y-6">
            {/* Premium Search Bar */}
            <Card className="p-2 shadow-lg border-0 bg-white/90 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
              <SearchBar
                searchQuery={searchState.searchQuery}
                onSubmit={setSearchQuery}
                placeHolder="Search by Cuisine or Restaurant Name"
                onReset={resetSearch}
              />
            </Card>

            {/* Enhanced Header Section */}
            <Card className="p-6 shadow-lg border-0 bg-gradient-to-r from-orange-500 to-amber-500 text-white">
              <div className="flex justify-between items-center flex-col gap-4 lg:flex-row">
                <SearchResultInfo total={results.pagination.total} city={city} />
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-1">
                  <SortOptionDropdown sortOption={searchState.sortOption} onChange={(value) => setSortOption(value)} />
                </div>
              </div>
            </Card>

            {/* Enhanced Results Grid */}
            <div className="space-y-6">
              {results.data.map((restaurant, index) => (
                <div
                  key={restaurant._id}
                  className="animate-in slide-in-from-bottom-4 duration-500"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <SearchResultCard restaurant={restaurant} />
                </div>
              ))}
            </div>

            {/* Enhanced Pagination */}
            <Card className="p-6 shadow-lg border-0 bg-white/90 backdrop-blur-sm">
              <PaginationSelector
                page={results.pagination.page}
                pages={results.pagination.pages}
                onPageChange={setPage}
              />
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SearchPage
