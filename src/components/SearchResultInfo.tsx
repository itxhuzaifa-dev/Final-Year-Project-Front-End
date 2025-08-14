"use client"

import { Link } from "react-router-dom"
import { MapPin, ArrowLeft, Sparkles, Navigation, Store, TrendingUp } from "lucide-react"
import { Button } from "./ui/button"

type Props = {
  total: number
  city: string
}

const SearchResultInfo = ({ total, city }: Props) => {
  return (
    <div className="space-y-6">
      {/* Main Info Section */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Left Content */}
        <div className="flex items-center gap-4">
          {/* Icon Container */}
          <div className="hidden sm:block">
            <div className="relative">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center shadow-xl">
                <Store className="w-8 h-8 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center animate-bounce">
                <span className="text-xs font-bold text-gray-800">{total}</span>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-800">
              Restaurants in 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600 ml-2">
                {city}
              </span>
            </h1>
            <p className="text-gray-600 mt-1 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-orange-500" />
              {total} amazing places to order from
            </p>
          </div>
        </div>

        {/* Right Actions */}
        <Link to="/">
          <Button
            variant="outline"
            className="border-2 border-orange-200 hover:border-orange-300 bg-white hover:bg-orange-50 text-orange-600 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform duration-300" />
            Change Location
          </Button>
        </Link>
      </div>

      {/* Stats Bar */}
      {/* <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-sm text-purple-600 font-medium">Top Rated</p>
              <p className="text-lg font-bold text-purple-700">{Math.floor(total * 0.3)}</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-sm text-green-600 font-medium">Fast Delivery</p>
              <p className="text-lg font-bold text-green-700">{Math.floor(total * 0.5)}</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-4 border border-amber-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-lg">🔥</span>
            </div>
            <div>
              <p className="text-sm text-orange-600 font-medium">New This Week</p>
              <p className="text-lg font-bold text-orange-700">{Math.floor(total * 0.15)}</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-lg">🎁</span>
            </div>
            <div>
              <p className="text-sm text-blue-600 font-medium">With Offers</p>
              <p className="text-lg font-bold text-blue-700">{Math.floor(total * 0.4)}</p>
            </div>
          </div>
        </div>
      </div> */}
    </div>
  )
}

export default SearchResultInfo