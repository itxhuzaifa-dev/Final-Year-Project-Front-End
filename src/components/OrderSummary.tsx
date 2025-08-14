"use client"

import type { CartItem } from "@/pages/DetailPage"
import type { Restaurant } from "@/types"
import { CardContent, CardHeader, CardTitle } from "./ui/card"
import { Badge } from "./ui/badge"
import { Separator } from "./ui/separator"
import { Trash2, ShoppingBag, Sparkles } from "lucide-react"
import { Button } from "./ui/button"

type Props = {
  restaurant: Restaurant
  cartItems: CartItem[]
  removeFromCart: (cartItem: CartItem) => void
}

const OrderSummary = ({ restaurant, cartItems, removeFromCart }: Props) => {
  const getTotalCost = () => {
    const totalInPence = cartItems.reduce((total, cartItem) => total + cartItem.price * cartItem.quantity, 0)
    const totalWithDelivery = totalInPence + restaurant.deliveryPrice
    return (totalWithDelivery / 100).toFixed(2)
  }

  const getSubtotal = () => {
    const totalInPence = cartItems.reduce((total, cartItem) => total + cartItem.price * cartItem.quantity, 0)
    return (totalInPence / 100).toFixed(2)
  }

  return (
    <>
      <CardHeader className="pb-4">
        <CardTitle className="text-2xl font-bold text-gray-900 flex items-center gap-3">
          <div className="p-2 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl shadow-lg">
            <ShoppingBag className="w-6 h-6 text-white" />
          </div>
          Your Premium Order
          <Sparkles className="w-5 h-5 text-orange-500" />
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        {cartItems.length === 0 ? (
          <div className="text-center py-8">
            <div className="relative mb-6">
              <div className="w-20 h-20 mx-auto bg-gradient-to-r from-orange-100 to-orange-200 rounded-full flex items-center justify-center">
                <ShoppingBag className="w-10 h-10 text-orange-400" />
              </div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-orange-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                <Sparkles className="w-3 h-3 text-white" />
              </div>
            </div>
            <p className="text-gray-700 text-lg font-medium mb-2">Your cart awaits</p>
            <p className="text-gray-500 text-sm">Add some premium dishes to get started!</p>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {cartItems.map((item, index) => (
                <div
                  key={item._id}
                  className="group relative p-4 bg-orange-50/50 backdrop-blur-sm rounded-xl border border-orange-200/50 hover:border-orange-300 transition-all duration-300 hover:shadow-md"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Badge className="bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0 font-bold text-sm px-3 py-1 shadow-md">
                        {item.quantity}×
                      </Badge>
                      <span className="font-semibold text-gray-900 group-hover:text-orange-700 transition-colors">
                        {item.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-bold text-lg bg-gradient-to-r from-orange-600 to-orange-500 bg-clip-text text-transparent">
                        Rs. {((item.price * item.quantity) / 100).toFixed(2)}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeFromCart(item)}
                        className="text-red-500 hover:text-red-600 hover:bg-red-50 p-2 h-8 w-8 rounded-lg transition-all duration-200"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Separator className="bg-orange-200" />

            <div className="space-y-4">
              <div className="flex justify-between text-gray-700">
                <span className="font-medium">Subtotal</span>
                <span className="font-semibold">Rs. {getSubtotal()}</span>
              </div>

              <div className="flex justify-between text-gray-700">
                <span className="font-medium">Premium Delivery</span>
                <span className="font-semibold">Rs. {(restaurant.deliveryPrice / 100).toFixed(2)}</span>
              </div>

              <Separator className="bg-orange-200" />

              <div className="flex justify-between items-center p-4 bg-gradient-to-r from-orange-50 to-orange-100 rounded-xl border border-orange-200">
                <span className="text-xl font-bold text-gray-900">Total</span>
                <span className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-orange-500 bg-clip-text text-transparent">
                  Rs. {getTotalCost()}
                </span>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </>
  )
}

export default OrderSummary
