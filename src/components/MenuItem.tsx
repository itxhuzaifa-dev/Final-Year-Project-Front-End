"use client"

import type { MenuItem as MenuItemType } from "../types"
import { Card, CardTitle } from "./ui/card"
import { Button } from "./ui/button"
import { Plus, Star, Flame, Crown } from "lucide-react"
import { Badge } from "./ui/badge"

type Props = {
  menuItem: MenuItemType
  addToCart: () => void
  index?: number
}

const MenuItem = ({ menuItem, addToCart, index = 0 }: Props) => {
  const isPopular = index < 3
  const isSignature = index < 2
  const isSpicy = index % 4 === 0

  return (
    <Card
      className="group relative bg-white/95 backdrop-blur-xl border border-orange-200/50 hover:border-orange-300 transition-all duration-500 hover:shadow-2xl hover:shadow-orange-500/20 rounded-2xl overflow-hidden cursor-pointer hover:scale-[1.02] hover:-translate-y-1"
      style={{
        animationDelay: `${index * 150}ms`,
      }}
    >
      {/* Premium Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 via-orange-400/5 to-orange-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Content */}
      <div className="relative p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1 space-y-3">
            {/* Title and Badges */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 flex-wrap">
                <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-orange-600 group-hover:to-orange-500 group-hover:bg-clip-text transition-all duration-300">
                  {menuItem.name}
                </CardTitle>
                {isSignature && (
                  <Badge className="bg-gradient-to-r from-orange-400 to-orange-500 text-white border-0 text-xs font-bold px-2 py-1 shadow-md">
                    <Crown className="w-3 h-3 mr-1" />
                    Signature
                  </Badge>
                )}
                {isSpicy && (
                  <Badge className="bg-gradient-to-r from-red-500 to-orange-500 text-white border-0 text-xs font-bold px-2 py-1 shadow-md">
                    <Flame className="w-3 h-3 mr-1" />
                    Spicy
                  </Badge>
                )}
              </div>

              {isPopular && (
                <div className="flex items-center gap-1 text-orange-500">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-gray-600 text-sm ml-2 font-medium">Most Loved</span>
                </div>
              )}
            </div>

            {/* Price */}
            <div className="flex items-center gap-2">
              <span className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-orange-500 bg-clip-text text-transparent">
                Rs. {(menuItem.price / 100).toFixed(2)}
              </span>
              <span className="text-gray-500 text-sm">per serving</span>
            </div>

            {/* Description */}
            <p className="text-gray-600 text-sm leading-relaxed">
              Crafted with premium ingredients and chef's special touch
            </p>
          </div>

          {/* Add Button */}
          <Button
            onClick={(e) => {
              e.stopPropagation()
              addToCart()
            }}
            className="ml-4 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white border-0 shadow-lg hover:shadow-xl hover:shadow-orange-500/50 transition-all duration-300 rounded-xl px-6 py-3 font-semibold group-hover:scale-110"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add to Cart
          </Button>
        </div>
      </div>

      {/* Bottom Accent Line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </Card>
  )
}

export default MenuItem
