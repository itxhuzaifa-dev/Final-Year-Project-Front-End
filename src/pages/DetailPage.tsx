"use client"

import { useGetRestaurant } from "@/api/RestaurantApi"
import MenuItem from "@/components/MenuItem"
import OrderSummary from "@/components/OrderSummary"
import RestaurantInfo from "@/components/RestaurantInfo"
import { Card, CardFooter } from "@/components/ui/card"
import { useState } from "react"
import { useParams } from "react-router-dom"
import type { MenuItem as MenuItemType } from "../types"
import CheckoutButton from "@/components/CheckoutButton"
import type { UserFormData } from "@/forms/user-profile-form/UserProfileForm"
import { useCreateCheckoutSession } from "@/api/OrderApi"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export type CartItem = {
  _id: string
  name: string
  price: number
  quantity: number
}

const DetailPage = () => {
  const { restaurantId } = useParams()
  const { restaurant, isLoading } = useGetRestaurant(restaurantId)
  const { createCheckoutSession, isLoading: isCheckoutLoading } = useCreateCheckoutSession()

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const storedCartItems = sessionStorage.getItem(`cartItems-${restaurantId}`)
    return storedCartItems ? JSON.parse(storedCartItems) : []
  })

  const addToCart = (menuItem: MenuItemType) => {
    setCartItems((prevCartItems) => {
      const existingCartItem = prevCartItems.find((cartItem) => cartItem._id === menuItem._id)

      let updatedCartItems

      if (existingCartItem) {
        updatedCartItems = prevCartItems.map((cartItem) =>
          cartItem._id === menuItem._id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem,
        )
      } else {
        updatedCartItems = [
          ...prevCartItems,
          {
            _id: menuItem._id,
            name: menuItem.name,
            price: menuItem.price,
            quantity: 1,
          },
        ]
      }

      sessionStorage.setItem(`cartItems-${restaurantId}`, JSON.stringify(updatedCartItems))

      return updatedCartItems
    })
  }

  const removeFromCart = (cartItem: CartItem) => {
    setCartItems((prevCartItems) => {
      const updatedCartItems = prevCartItems.filter((item) => cartItem._id !== item._id)

      sessionStorage.setItem(`cartItems-${restaurantId}`, JSON.stringify(updatedCartItems))

      return updatedCartItems
    })
  }

  const onCheckout = async (userFormData: UserFormData) => {
    if (!restaurant) {
      return
    }

    const checkoutData = {
      cartItems: cartItems.map((cartItem) => ({
        menuItemId: cartItem._id,
        name: cartItem.name,
        quantity: cartItem.quantity.toString(),
      })),
      restaurantId: restaurant._id,
      deliveryDetails: {
        name: userFormData.name,
        addressLine1: userFormData.addressLine1,
        city: userFormData.city,
        country: userFormData.country,
        email: userFormData.email as string,
      },
    }

    const data = await createCheckoutSession(checkoutData)
    window.location.href = data.url
  }

  if (isLoading || !restaurant) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-orange-50 to-white">
        <div className="relative">
          <div className="w-20 h-20 border-4 border-orange-200 border-t-orange-500 rounded-full animate-spin"></div>
          <div className="absolute inset-0 w-20 h-20 border-4 border-transparent border-t-orange-600 rounded-full animate-spin animate-reverse"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <div className="relative z-10 p-6 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto">
          <Button variant="ghost" size="sm" className="text-gray-700 hover:text-orange-600 hover:bg-orange-50">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </div>
      </div>

      {/* Hero Section - Split Layout */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-0 min-h-[500px]">
            {/* Left Side - Restaurant Image */}
            <div className="relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-orange-600/20"></div>
              <img
                src={restaurant.imageUrl || "/placeholder.svg?height=500&width=600"}
                className="w-full h-full object-cover"
                alt={restaurant.restaurantName}
              />
              {/* Decorative overlay pattern */}
              <div className="absolute inset-0 bg-gradient-to-t from-white/20 via-transparent to-transparent"></div>
            </div>

            {/* Right Side - Restaurant Info */}
            <div className="flex items-center p-8 lg:p-12 bg-gradient-to-br from-orange-50 to-white">
              <RestaurantInfo restaurant={restaurant} />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid xl:grid-cols-3 gap-8">
            {/* Menu Section */}
            <div className="xl:col-span-2 space-y-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <h2 className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-orange-500 bg-clip-text text-transparent">
                    Our Menu
                  </h2>
                  <Sparkles className="w-6 h-6 text-orange-500" />
                </div>
                <Badge className="bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0 px-4 py-2 text-sm font-medium shadow-lg">
                  {restaurant.menuItems.length} Items
                </Badge>
              </div>

              <div className="grid gap-6">
                {restaurant.menuItems.map((menuItem, index) => (
                  <MenuItem
                    key={menuItem._id}
                    menuItem={menuItem}
                    addToCart={() => addToCart(menuItem)}
                    index={index}
                  />
                ))}
              </div>
            </div>

            {/* Order Summary Sidebar */}
            <div className="xl:col-span-1">
              <div className="sticky top-6">
                <Card className="bg-white border border-gray-200 shadow-xl rounded-2xl overflow-hidden">
                  <OrderSummary restaurant={restaurant} cartItems={cartItems} removeFromCart={removeFromCart} />
                  <CardFooter className="p-6 bg-gray-50">
                    <CheckoutButton
                      disabled={cartItems.length === 0}
                      onCheckout={onCheckout}
                      isLoading={isCheckoutLoading}
                    />
                  </CardFooter>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DetailPage
