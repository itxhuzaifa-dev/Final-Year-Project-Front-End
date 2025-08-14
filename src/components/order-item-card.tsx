"use client"

import type { Order, OrderStatus } from "@/types"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Badge } from "./ui/badge"
import { Label } from "./ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger } from "./ui/select"
import { ORDER_STATUS } from "@/config/order-status-config"
import { useUpdateMyRestaurantOrder } from "@/api/MyRestaurantApi"
import { useEffect, useState } from "react"
import { User, MapPin, Clock, CreditCard, Package } from "lucide-react"

type Props = {
  order: Order
  onStatusUpdate?: (orderId: string, newStatus: OrderStatus) => void
}

const OrderItemCard = ({ order, onStatusUpdate }: Props) => {
  const { updateRestaurantStatus, isLoading } = useUpdateMyRestaurantOrder()
  const [status, setStatus] = useState<OrderStatus>(order.status)

  useEffect(() => {
    setStatus(order.status)
  }, [order.status])

  const handleStatusChange = async (newStatus: OrderStatus) => {
    // Optimistically update local state
    setStatus(newStatus)

    // Call parent callback if provided
    if (onStatusUpdate) {
      onStatusUpdate(order._id as string, newStatus)
    }

    try {
      await updateRestaurantStatus({
        orderId: order._id as string,
        status: newStatus,
      })
    } catch (error) {
      // Revert on error
      setStatus(order.status)
      console.error("Failed to update order status:", error)
    }
  }

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case "placed":
        return "bg-blue-100 text-blue-800 hover:bg-blue-200"
      case "awaitingConfirmation":
        return "bg-yellow-100 text-yellow-800 hover:bg-yellow-200"
      case "inProgress":
        return "bg-orange-100 text-orange-800 hover:bg-orange-200"
      case "outForDelivery":
        return "bg-purple-100 text-purple-800 hover:bg-purple-200"
      case "delivered":
        return "bg-green-100 text-green-800 hover:bg-green-200"
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-200"
    }
  }

  const getTime = () => {
    const orderDateTime = new Date(order.createdAt)
    return orderDateTime.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
  }

  const getDate = () => {
    const orderDateTime = new Date(order.createdAt)
    return orderDateTime.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  return (
    <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-white to-gray-50 w-full max-w-4xl mx-auto">
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 h-1"></div>

      <CardHeader className="bg-white p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4 sm:mb-6">
          <CardTitle className="text-lg sm:text-xl font-semibold text-gray-900">
            Order #{order._id?.slice(-6).toUpperCase()}
          </CardTitle>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-gray-600">
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {getTime()}
            </span>
            <span className="hidden sm:block">•</span>
            <span>{getDate()}</span>
          </div>
        </div>

        {/* Mobile Layout - Stacked */}
        <div className="block sm:hidden space-y-3">
          <div className="flex items-center gap-3 bg-blue-50 rounded-lg p-3 border border-blue-100">
            <div className="bg-blue-500 rounded-lg p-2 flex-shrink-0">
              <User className="h-4 w-4 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-blue-600 uppercase tracking-wide">Customer</p>
              <p className="font-semibold text-gray-900 truncate">{order.deliveryDetails.name}</p>
              <p className="text-sm text-gray-600 truncate">{order.deliveryDetails.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-green-50 rounded-lg p-3 border border-green-100">
            <div className="bg-green-500 rounded-lg p-2 flex-shrink-0">
              <MapPin className="h-4 w-4 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-green-600 uppercase tracking-wide">Address</p>
              <p className="font-semibold text-gray-900 text-sm truncate">{order.deliveryDetails.addressLine1}</p>
              <p className="text-sm text-gray-600 truncate">{order.deliveryDetails.city}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-2 bg-orange-50 rounded-lg p-3 border border-orange-100">
              <div className="bg-orange-500 rounded-lg p-2 flex-shrink-0">
                <Package className="h-3 w-3 text-white" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-orange-600 uppercase tracking-wide">Items</p>
                <p className="font-semibold text-gray-900 text-sm">{order.cartItems.length}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-purple-50 rounded-lg p-3 border border-purple-100">
              <div className="bg-purple-500 rounded-lg p-2 flex-shrink-0">
                <CreditCard className="h-3 w-3 text-white" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-purple-600 uppercase tracking-wide">Total</p>
                <p className="font-bold text-gray-900 text-sm">PKR {(order.totalAmount / 100).toFixed(2)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Layout - Grid */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="flex items-center gap-3 bg-blue-50 rounded-lg p-3 border border-blue-100">
            <div className="bg-blue-500 rounded-lg p-2">
              <User className="h-4 w-4 text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-blue-600 uppercase tracking-wide">Customer</p>
              <p className="font-semibold text-gray-900 truncate">{order.deliveryDetails.name}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-green-50 rounded-lg p-3 border border-green-100">
            <div className="bg-green-500 rounded-lg p-2">
              <MapPin className="h-4 w-4 text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-green-600 uppercase tracking-wide">Address</p>
              <p className="font-semibold text-gray-900 text-sm truncate">
                {order.deliveryDetails.addressLine1}, {order.deliveryDetails.city}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-orange-50 rounded-lg p-3 border border-orange-100">
            <div className="bg-orange-500 rounded-lg p-2">
              <Package className="h-4 w-4 text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-orange-600 uppercase tracking-wide">Items</p>
              <p className="font-semibold text-gray-900">{order.cartItems.length}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-purple-50 rounded-lg p-3 border border-purple-100">
            <div className="bg-purple-500 rounded-lg p-2">
              <CreditCard className="h-4 w-4 text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-purple-600 uppercase tracking-wide">Total</p>
              <p className="font-bold text-gray-900">PKR {(order.totalAmount / 100).toFixed(2)}</p>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 sm:space-y-6 bg-gray-50 p-4 sm:p-6">
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-gray-800 rounded-lg p-2">
              <Package className="h-4 w-4 text-white" />
            </div>
            <h3 className="font-semibold text-gray-900">Order Items</h3>
          </div>

          <div className="space-y-2">
            {order.cartItems.map((cartItem, index) => (
              <div
                key={index}
                className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2 hover:bg-gray-100 transition-colors"
              >
                <span className="font-medium text-gray-800 text-sm sm:text-base truncate flex-1 mr-2">
                  {cartItem.name}
                </span>
                <Badge variant="secondary" className="bg-blue-100 text-blue-800 hover:bg-blue-200 flex-shrink-0">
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
            <SelectTrigger className="w-full border-0 bg-transparent p-0 h-auto">
              <Badge
                variant="secondary"
                className={`capitalize cursor-pointer ${getStatusColor(status)} w-full justify-center py-2 sm:py-3 text-sm sm:text-base`}
              >
                {status === "awaitingConfirmation"
                  ? "Awaiting Restaurant Confirmation"
                  : status.replace(/([A-Z])/g, " $1").trim()}
              </Badge>
            </SelectTrigger>
            <SelectContent className="w-full">
              {ORDER_STATUS.map((statusOption) => (
                <SelectItem key={statusOption.value} value={statusOption.value}>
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
