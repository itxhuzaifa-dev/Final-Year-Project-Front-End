"use client"

import type { Order, OrderStatus } from "@/types"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Badge } from "./ui/badge"
import { Label } from "./ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { ORDER_STATUS } from "@/config/order-status-config"
import { useUpdateMyRestaurantOrder } from "@/api/MyRestaurantApi"
import { useEffect, useState } from "react"
import { User, MapPin, Clock, CreditCard, Package } from "lucide-react"

type Props = {
  order: Order
}

const OrderItemCard = ({ order }: Props) => {
  const { updateRestaurantStatus, isLoading } = useUpdateMyRestaurantOrder()
  const [status, setStatus] = useState<OrderStatus>(order.status)

  useEffect(() => {
    setStatus(order.status)
  }, [order.status])

  const handleStatusChange = async (newStatus: OrderStatus) => {
    await updateRestaurantStatus({
      orderId: order._id as string,
      status: newStatus,
    })
    setStatus(newStatus)
  }

  const getTime = () => {
    const orderDateTime = new Date(order.createdAt)

    const hours = orderDateTime.getHours()
    const minutes = orderDateTime.getMinutes()

    const paddedMinutes = minutes < 10 ? `0${minutes}` : minutes

    return `${hours}:${paddedMinutes}`
  }

  return (
    <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-white to-gray-50">
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 h-1"></div>

      <CardHeader className="bg-white">
        <CardTitle className="text-lg font-semibold text-gray-900 mb-4">
          Order #{order._id?.slice(-6).toUpperCase()}
        </CardTitle>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="flex items-center gap-3 bg-blue-50 rounded-lg p-3 border border-blue-100">
            <div className="bg-blue-500 rounded-lg p-2">
              <User className="h-4 w-4 text-white" />
            </div>
            <div>
              <p className="text-xs font-medium text-blue-600 uppercase tracking-wide">Customer</p>
              <p className="font-semibold text-gray-900">{order.deliveryDetails.name}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-green-50 rounded-lg p-3 border border-green-100">
            <div className="bg-green-500 rounded-lg p-2">
              <MapPin className="h-4 w-4 text-white" />
            </div>
            <div>
              <p className="text-xs font-medium text-green-600 uppercase tracking-wide">Address</p>
              <p className="font-semibold text-gray-900 text-sm">
                {order.deliveryDetails.addressLine1}, {order.deliveryDetails.city}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-orange-50 rounded-lg p-3 border border-orange-100">
            <div className="bg-orange-500 rounded-lg p-2">
              <Clock className="h-4 w-4 text-white" />
            </div>
            <div>
              <p className="text-xs font-medium text-orange-600 uppercase tracking-wide">Time</p>
              <p className="font-semibold text-gray-900">{getTime()}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-purple-50 rounded-lg p-3 border border-purple-100">
            <div className="bg-purple-500 rounded-lg p-2">
              <CreditCard className="h-4 w-4 text-white" />
            </div>
            <div>
              <p className="text-xs font-medium text-purple-600 uppercase tracking-wide">Total</p>
              <p className="font-bold text-gray-900">Rs. {(order.totalAmount / 100).toFixed(2)}</p>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6 bg-gray-50">
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-gray-800 rounded-lg p-2">
              <Package className="h-4 w-4 text-white" />
            </div>
            <h3 className="font-semibold text-gray-900">Order Items</h3>
          </div>

          <div className="space-y-2">
            {order.cartItems.map((cartItem, index) => (
              <div key={index} className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2">
                <span className="font-medium text-gray-800">{cartItem.name}</span>
                <Badge variant="secondary" className="bg-blue-100 text-blue-800 hover:bg-blue-200">
                  {cartItem.quantity}
                </Badge>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <Label htmlFor="status" className="text-sm font-semibold text-gray-900 mb-3 block">
            Update Order Status
          </Label>
          <Select
            value={status}
            disabled={isLoading}
            onValueChange={(value) => handleStatusChange(value as OrderStatus)}
          >
            <SelectTrigger
              id="status"
              className="bg-white border-2 border-gray-200 hover:border-blue-300 focus:border-blue-500 transition-colors"
            >
              <SelectValue placeholder="Select status" />
            </SelectTrigger>
            <SelectContent position="popper" className="bg-white border-2 border-gray-200 shadow-xl">
              {ORDER_STATUS.map((statusOption) => (
                <SelectItem
                  key={statusOption.value}
                  value={statusOption.value}
                  className="hover:bg-blue-50 focus:bg-blue-50"
                >
                  {statusOption.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  )
}

export default OrderItemCard
