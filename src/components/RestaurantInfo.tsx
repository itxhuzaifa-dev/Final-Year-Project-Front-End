import type { Restaurant } from "@/types"
import { MapPin, Clock, Truck, Award, Users, Star } from "lucide-react"
import { Badge } from "./ui/badge"

type Props = {
  restaurant: Restaurant
}

const RestaurantInfo = ({ restaurant }: Props) => {
  return (
    <div className="w-full space-y-6">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">{restaurant.restaurantName}</h1>
            <div className="flex items-center gap-2 text-gray-600">
              <MapPin className="w-5 h-5 text-orange-500" />
              <span className="text-lg">
                {restaurant.city}, {restaurant.country}
              </span>
            </div>
          </div>
        </div>

        {/* Rating and Reviews */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 bg-orange-500 px-3 py-1 rounded-full">
            <Star className="w-4 h-4 text-white fill-current" />
            <span className="text-white font-semibold">4.9</span>
          </div>
          <div className="flex items-center gap-1 text-gray-600">
            <Users className="w-4 h-4" />
            <span>2,100+ reviews</span>
          </div>
          <Badge className="bg-orange-100 text-orange-700 border-orange-200">
            <Award className="w-3 h-3 mr-1" />
            Premium
          </Badge>
        </div>
      </div>

      {/* Cuisines */}
      <div className="space-y-2">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Cuisines</h3>
        <div className="flex flex-wrap gap-2">
          {restaurant.cuisines.map((cuisine, index) => (
            <Badge
              key={index}
              variant="outline"
              className="bg-white text-gray-700 border-gray-300 hover:bg-gray-50 px-3 py-1"
            >
              {cuisine}
            </Badge>
          ))}
        </div>
      </div>

      {/* Delivery Info */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Clock className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <div className="text-sm font-semibold text-gray-900">Delivery Time</div>
              <div className="text-sm text-gray-600">20-35 min</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Truck className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <div className="text-sm font-semibold text-gray-900">Delivery Fee</div>
              <div className="text-sm text-gray-600">Rs. {(restaurant.deliveryPrice / 100).toFixed(2)}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RestaurantInfo
