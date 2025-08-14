"use client"

import React from "react"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, Eye, User, Package, Calendar, DollarSign } from "lucide-react"
import { ORDER_STATUS } from "@/config/order-status-config"
import { useUpdateMyRestaurantOrder } from "@/api/MyRestaurantApi"
import type { Order, OrderStatus } from "@/types"
import { useState } from "react"

type Props = {
  orders: Order[]
}

const OrdersTable = ({ orders }: Props) => {
  const { updateRestaurantStatus, isLoading } = useUpdateMyRestaurantOrder()
  const [localOrders, setLocalOrders] = useState<Order[]>(orders)

  // Update local orders when props change
  React.useEffect(() => {
    setLocalOrders(orders)
  }, [orders])

  const handleStatusChange = async (orderId: string, newStatus: OrderStatus) => {
    // Optimistically update the UI
    setLocalOrders((prevOrders) =>
      prevOrders.map((order) => (order._id === orderId ? { ...order, status: newStatus } : order)),
    )

    try {
      await updateRestaurantStatus({
        orderId,
        status: newStatus,
      })
    } catch (error) {
      // Revert on error
      setLocalOrders(orders)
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

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      month: "numeric",
      day: "numeric",
      year: "numeric",
    })
  }

  const formatTime = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
  }

  // Mobile Card View Component
  const MobileOrderCard = ({ order }: { order: Order }) => (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 space-y-4 hover:shadow-md transition-shadow duration-200">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
            <Package className="w-4 h-4 text-blue-600" />
          </div>
          <div>
            <p className="font-semibold text-gray-900 text-sm">Order #{order._id?.slice(-6).toUpperCase()}</p>
            <p className="text-xs text-gray-500">{formatTime(order.createdAt)}</p>
          </div>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <MoreHorizontal className="h-4 w-4" />
              <span className="sr-only">Open menu</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem className="flex items-center gap-2">
              <Eye className="h-4 w-4" />
              View Details
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Customer Info */}
      <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-3">
        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
          <User className="w-4 h-4 text-green-600" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-medium text-gray-900 text-sm truncate">{order.deliveryDetails.name}</p>
          <p className="text-xs text-gray-500 truncate">{order.deliveryDetails.email}</p>
        </div>
      </div>

      {/* Order Details Grid */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-blue-50 rounded-lg p-3 border border-blue-100">
          <div className="flex items-center gap-2 mb-1">
            <Package className="w-3 h-3 text-blue-600" />
            <p className="text-xs font-medium text-blue-600">Items</p>
          </div>
          <p className="font-semibold text-gray-900 text-sm">{order.cartItems.length}</p>
          <p className="text-xs text-gray-500">{order.cartItems.reduce((sum, item) => sum + item.quantity, 0)} qty</p>
        </div>

        <div className="bg-green-50 rounded-lg p-3 border border-green-100">
          <div className="flex items-center gap-2 mb-1">
            <DollarSign className="w-3 h-3 text-green-600" />
            <p className="text-xs font-medium text-green-600">Total</p>
          </div>
          <p className="font-semibold text-gray-900 text-sm">PKR {(order.totalAmount / 100).toFixed(2)}</p>
        </div>
      </div>

      {/* Status and Date */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-gray-400" />
          <span className="text-sm text-gray-600">{formatDate(order.createdAt)}</span>
        </div>
        <Select
          value={order.status}
          disabled={isLoading}
          onValueChange={(value) => handleStatusChange(order._id as string, value as OrderStatus)}
        >
          <SelectTrigger className="w-auto border-0 bg-transparent p-0 h-auto">
            <Badge variant="secondary" className={`capitalize cursor-pointer text-xs ${getStatusColor(order.status)}`}>
              {order.status === "awaitingConfirmation"
                ? "Awaiting Confirmation"
                : order.status.replace(/([A-Z])/g, " $1").trim()}
            </Badge>
          </SelectTrigger>
          <SelectContent>
            {ORDER_STATUS.map((statusOption) => (
              <SelectItem key={statusOption.value} value={statusOption.value}>
                {statusOption.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  )

  return (
    <div className="w-full">
      {/* Mobile View - Cards */}
      <div className="block lg:hidden space-y-4">
        {localOrders.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
            <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 font-medium">No orders found</p>
            <p className="text-sm text-gray-400">Orders will appear here when customers place them</p>
          </div>
        ) : (
          localOrders.map((order) => <MobileOrderCard key={order._id} order={order} />)
        )}
      </div>

      {/* Desktop View - Table */}
      <div className="hidden lg:block bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50/50">
                <TableHead className="font-semibold text-gray-700 px-6 py-4">Customer</TableHead>
                <TableHead className="font-semibold text-gray-700 px-6 py-4">Items</TableHead>
                <TableHead className="font-semibold text-gray-700 px-6 py-4">Total</TableHead>
                <TableHead className="font-semibold text-gray-700 px-6 py-4">Status</TableHead>
                <TableHead className="font-semibold text-gray-700 px-6 py-4">Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {localOrders.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12">
                    <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500 font-medium">No orders found</p>
                    <p className="text-sm text-gray-400">Orders will appear here when customers place them</p>
                  </TableCell>
                </TableRow>
              ) : (
                localOrders.map((order) => (
                  <TableRow key={order._id} className="hover:bg-gray-50/50 transition-colors">
                    <TableCell className="py-4 px-6">
                      <div className="flex flex-col">
                        <span className="font-medium text-gray-900">{order.deliveryDetails.name}</span>
                        <span className="text-sm text-gray-500">{order.deliveryDetails.email}</span>
                      </div>
                    </TableCell>

                    <TableCell className="py-4 px-6">
                      <div className="flex flex-col">
                        <span className="font-medium text-gray-900">{order.cartItems.length}</span>
                        <span className="text-sm text-gray-500">
                          {order.cartItems.reduce((sum, item) => sum + item.quantity, 0)} total qty
                        </span>
                      </div>
                    </TableCell>

                    <TableCell className="py-4 px-6">
                      <span className="font-semibold text-gray-900">PKR {(order.totalAmount / 100).toFixed(2)}</span>
                    </TableCell>

                    <TableCell className="py-4 px-6">
                      <Select
                        value={order.status}
                        disabled={isLoading}
                        onValueChange={(value) => handleStatusChange(order._id as string, value as OrderStatus)}
                      >
                        <SelectTrigger className="w-auto border-0 bg-transparent p-0 h-auto">
                          <Badge
                            variant="secondary"
                            className={`capitalize cursor-pointer ${getStatusColor(order.status)}`}
                          >
                            {order.status === "awaitingConfirmation"
                              ? "Awaiting Restaurant Confirmation"
                              : order.status.replace(/([A-Z])/g, " $1").trim()}
                          </Badge>
                        </SelectTrigger>
                        <SelectContent>
                          {ORDER_STATUS.map((statusOption) => (
                            <SelectItem key={statusOption.value} value={statusOption.value}>
                              {statusOption.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </TableCell>

                    <TableCell className="py-4 px-6">
                      <div className="flex flex-col">
                        <span className="text-gray-700">{formatDate(order.createdAt)}</span>
                        <span className="text-sm text-gray-500">{formatTime(order.createdAt)}</span>
                      </div>
                    </TableCell>

                    {/* <TableCell className="py-4 px-6 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Open menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                          <DropdownMenuItem className="flex items-center gap-2">
                            <Eye className="h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell> */}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  )
}

export default OrdersTable
