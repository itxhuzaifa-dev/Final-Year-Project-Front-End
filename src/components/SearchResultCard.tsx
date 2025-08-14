"use client"

import type { Restaurant } from "@/types"
import { Link } from "react-router-dom"
import { AspectRatio } from "./ui/aspect-ratio"
import { Banknote, Clock, Star, MapPin, Sparkles, TrendingUp, Heart } from "lucide-react"
import LiveKitchenStreamPopover from "./LiveKitchenStream"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"

type Props = {
  restaurant: Restaurant
}

const SearchResultCard = ({ restaurant }: Props) => {
  const [isFavorite, setIsFavorite] = useState(false)
  const rating = (Math.random() * 2 + 3).toFixed(1) // Simulated rating between 3.0-5.0
  const reviewCount = Math.floor(Math.random() * 500) + 50

  return (
    <Card className="group relative overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border-0 bg-white hover:scale-[1.01]">
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-transparent to-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      <CardContent className="p-0 relative">
        <Link to={`/detail/${restaurant._id}`} className="grid lg:grid-cols-[2fr_3fr] gap-0">
          {/* Enhanced Image Section */}
          <div className="relative overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
            <AspectRatio ratio={16 / 10}>
              <img
                src={restaurant.imageUrl || "/placeholder.svg"}
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-1"
                alt={restaurant.restaurantName}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </AspectRatio>

            {/* Overlays and Badges */}
            {/* <div className="absolute top-4 left-4 flex flex-col gap-2">
              <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0 shadow-lg backdrop-blur-md bg-opacity-90">
                <Sparkles className="w-3 h-3 mr-1" />
                Featured
              </Badge>
              {restaurant.deliveryPrice < 5 && (
                <Badge className="bg-gradient-to-r from-green-600 to-emerald-600 text-white border-0 shadow-lg backdrop-blur-md bg-opacity-90">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  Best Value
                </Badge>
              )}
            </div> */}

            {/* Favorite Button */}
            {/* <button
              onClick={(e) => {
                e.preventDefault()
                setIsFavorite(!isFavorite)
              }}
              className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-300 z-10"
            >
              <Heart className={`w-5 h-5 transition-colors duration-300 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
            </button> */}

            {/* Rating Badge */}
            {/* <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-md text-white px-3 py-1.5 rounded-full flex items-center gap-2 text-sm font-medium">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span>{rating}</span>
              <span className="text-white/70">({reviewCount})</span>
            </div> */}
          </div>

          {/* Enhanced Content Section */}
          <div className="p-6 flex flex-col justify-between relative">
            <div>
              <h3 className="text-2xl font-bold tracking-tight mb-2 text-gray-800 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-orange-600 group-hover:to-red-600 transition-all duration-300 line-clamp-2">
                {restaurant.restaurantName}
              </h3>

              {/* Cuisine Tags with Animation */}
              <div className="flex flex-wrap gap-2 mb-4">
                {restaurant.cuisines.slice(0, 3).map((cuisine, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="bg-gradient-to-r from-orange-50 to-amber-50 text-orange-700 border border-orange-200 hover:border-orange-300 hover:shadow-md transform hover:-translate-y-0.5 transition-all duration-200"
                  >
                    {cuisine}
                  </Badge>
                ))}
                {restaurant.cuisines.length > 3 && (
                  <Badge variant="outline" className="text-gray-500 border-gray-300 hover:border-gray-400">
                    +{restaurant.cuisines.length - 3} more
                  </Badge>
                )}
              </div>
            </div>

            {/* Enhanced Info Grid */}
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="group/item relative overflow-hidden bg-gradient-to-br from-emerald-50 to-green-50 rounded-xl p-3 border border-emerald-200 hover:border-emerald-300 transition-all duration-300">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                      <Clock className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-emerald-600 font-medium">Delivery</p>
                      <p className="text-sm font-bold text-emerald-700">{restaurant.estimatedDeliveryTime} min</p>
                    </div>
                  </div>
                </div>

                <div className="group/item relative overflow-hidden bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-3 border border-amber-200 hover:border-amber-300 transition-all duration-300">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-amber-500 rounded-lg flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                      <Banknote className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-orange-600 font-medium">Min Order</p>
                      <p className="text-sm font-bold text-orange-700">PKR {(restaurant.deliveryPrice * 2.5).toFixed(0)}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Location with Pulse Animation */}
              <div className="flex items-center gap-2 text-gray-600 bg-gray-50 rounded-lg px-3 py-2">
                <div className="relative">
                  <MapPin className="w-4 h-4 text-gray-500" />
                  <div className="absolute inset-0 animate-ping">
                    <MapPin className="w-4 h-4 text-gray-400 opacity-75" />
                  </div>
                </div>
                <span className="text-sm font-medium">Available for delivery in your area</span>
              </div>
            </div>
          </div>
        </Link>

        {/* Live Stream Button - Enhanced positioning */}
        <div className="absolute top-4 right-4 z-20 lg:top-6 lg:right-6">
          <LiveKitchenStreamPopover linkOFStream={restaurant.liveLink || ""} />
        </div>
      </CardContent>
    </Card>
  )
}

export default SearchResultCard