"use client"

import { useState, useEffect } from "react"
import type { Order } from "@/types"
import { ORDER_STATUS } from "@/config/order-status-config"
import { Clock, CheckCircle, Calendar, MapPin, Truck } from "lucide-react"

type Props = {
  order: Order
}

const OrderStatusHeader = ({ order }: Props) => {
  const [timeRemaining, setTimeRemaining] = useState<string>("")

  const getExpectedDelivery = () => {
    const created = new Date(order.createdAt)
    const expectedDelivery = new Date(created)
    expectedDelivery.setMinutes(expectedDelivery.getMinutes() + (order.restaurant.estimatedDeliveryTime || 30))

    // Format the expected delivery time in 12-hour format
    let hours = expectedDelivery.getHours()
    const minutes = expectedDelivery.getMinutes()
    const paddedMinutes = minutes < 10 ? `0${minutes}` : minutes

    // Convert to 12-hour format
    const ampm = hours >= 12 ? "PM" : "AM"
    hours = hours % 12
    hours = hours ? hours : 12 // the hour '0' should be '12'

    // Format the original order creation time for delivery date
    const day = created.getDate()
    const month = created.getMonth() + 1
    const year = created.getFullYear()
    let createdHours = created.getHours()
    const createdMinutes = created.getMinutes()
    const createdPaddedMinutes = createdMinutes < 10 ? `0${createdMinutes}` : createdMinutes

    // Convert created time to 12-hour format
    const createdAmpm = createdHours >= 12 ? "PM" : "AM"
    createdHours = createdHours % 12
    createdHours = createdHours ? createdHours : 12

    return {
      fullDateTime: `${day}/${month}/${year} ${createdHours}:${createdPaddedMinutes} ${createdAmpm}`,
      expectedByTime: `${hours}:${paddedMinutes} ${ampm}`,
      deliveryTime: expectedDelivery,
    }
  }

  const getOrderStatusInfo = () => {
    const statusInfo = ORDER_STATUS.find((o) => o.value === order.status) || ORDER_STATUS[0]
    return statusInfo
  }

  // Calculate and update remaining time
  useEffect(() => {
    const updateTimer = () => {
      const now = new Date()
      const deliveryTime = getExpectedDelivery().deliveryTime
      const timeDiff = deliveryTime.getTime() - now.getTime()

      if (timeDiff <= 0) {
        setTimeRemaining("Delivered")
        return
      }

      const minutes = Math.floor(timeDiff / (1000 * 60))
      const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000)

      if (minutes > 0) {
        setTimeRemaining(`${minutes} min${minutes !== 1 ? "s" : ""}`)
      } else {
        setTimeRemaining(`${seconds} sec${seconds !== 1 ? "s" : ""}`)
      }
    }

    updateTimer()
    const interval = setInterval(updateTimer, 1000)
    return () => clearInterval(interval)
  }, [order.createdAt, order.restaurant.estimatedDeliveryTime])

  const statusInfo = getOrderStatusInfo()
  const isCompleted = statusInfo.progressValue === 100
  const deliveryInfo = getExpectedDelivery()

  const progressSteps = [
    { label: "Placed", value: 0, status: "placed" },
    { label: "Confirmed", value: 25, status: "paid" },
    { label: "In Progress", value: 50, status: "inProgress" },
    { label: "Out for Delivery", value: 75, status: "outForDelivery" },
    { label: "Delivered", value: 100, status: "delivered" },
  ]

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-white rounded-lg md:rounded-2xl p-4 md:p-6 shadow-sm border border-gray-100">
        {/* Mobile Layout */}
        <div className="block md:hidden space-y-4">
          {/* Mobile Header */}
          <div className="flex items-center gap-3">
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                isCompleted ? "bg-green-100" : "bg-blue-100"
              }`}
            >
              <CheckCircle className={`h-6 w-6 ${isCompleted ? "text-green-600" : "text-blue-600"}`} />
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-lg font-bold text-gray-900">Order Status</h2>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${isCompleted ? "bg-green-600" : "bg-blue-600"}`}></div>
                <p className={`text-sm font-semibold ${isCompleted ? "text-green-600" : "text-blue-600"}`}>
                  {statusInfo.label}
                </p>
              </div>
              <p className="text-xs text-gray-500">Order #{order._id?.slice(-8) || "N/A"}</p>
            </div>
          </div>

          {/* Mobile Delivery Info Grid */}
          <div className="grid grid-cols-1 gap-3 bg-gray-50 rounded-lg p-3">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-gray-400 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 font-medium">Delivery Date</p>
                <p className="text-sm font-semibold text-gray-900">{deliveryInfo.fullDateTime}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-gray-400 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 font-medium">Expected by</p>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-gray-900">{deliveryInfo.expectedByTime}</p>
                  {!isCompleted && timeRemaining && (
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">
                      {timeRemaining}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-gray-400 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 font-medium">From</p>
                <p className="text-sm font-semibold text-gray-900 truncate">{order.restaurant?.name || "Restaurant"}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden md:block">
          <div className="flex justify-between items-start gap-6">
            {/* Left Side - Order Status */}
            <div className="flex items-start gap-4">
              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                  isCompleted ? "bg-green-100" : "bg-blue-100"
                }`}
              >
                <CheckCircle className={`h-8 w-8 ${isCompleted ? "text-green-600" : "text-blue-600"}`} />
              </div>
              <div className="space-y-1">
                <h2 className="text-2xl font-bold text-gray-900">Order Status</h2>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${isCompleted ? "bg-green-600" : "bg-blue-600"}`}></div>
                  <p className={`text-lg font-semibold ${isCompleted ? "text-green-600" : "text-blue-600"}`}>
                    {statusInfo.label}
                  </p>
                </div>
                <p className="text-sm text-gray-500">Order #{order._id?.slice(-8) || "N/A"}</p>
              </div>
            </div>

            {/* Right Side - Delivery Info */}
            <div className="space-y-4 min-w-[200px]">
              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500 font-medium">Delivery Date</p>
                  <p className="text-base font-semibold text-gray-900">{deliveryInfo.fullDateTime}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500 font-medium">Expected by</p>
                  <div className="flex items-center gap-2">
                    <p className="text-base font-semibold text-gray-900">{deliveryInfo.expectedByTime}</p>
                    {!isCompleted && timeRemaining && (
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">
                        {timeRemaining}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500 font-medium">From</p>
                  <p className="text-base font-semibold text-gray-900">{order.restaurant?.name || "Restaurant"}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Section - Shared */}
        <div className="mt-6 space-y-4">
          {/* Progress Header */}
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${isCompleted ? "bg-green-600" : "bg-blue-600"}`}></div>
              <span className="text-base md:text-lg font-semibold text-gray-900">Order Progress</span>
            </div>
            <div className="flex items-center gap-2">
              <span className={`text-base md:text-lg font-bold ${isCompleted ? "text-green-600" : "text-blue-600"}`}>
                {statusInfo.progressValue}%
              </span>
              <span className="text-xs md:text-sm text-gray-500 font-medium">Complete</span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="relative">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-1000 ease-out ${
                  isCompleted ? "bg-green-600" : "bg-blue-600"
                }`}
                style={{ width: `${statusInfo.progressValue}%` }}
              ></div>
            </div>
          </div>

          {/* Progress Steps - Mobile Optimized */}
          <div className="pt-2">
            <div className="flex justify-between items-center">
              {progressSteps.map((step, index) => {
                const isStepCompleted = statusInfo.progressValue >= step.value
                return (
                  <div key={index} className="flex flex-col items-center flex-1">
                    <div
                      className={`w-3 h-3 md:w-4 md:h-4 rounded-full border-2 transition-all duration-300 ${
                        isStepCompleted
                          ? isCompleted
                            ? "bg-green-600 border-green-600"
                            : "bg-blue-600 border-blue-600"
                          : "bg-white border-gray-300"
                      }`}
                    ></div>
                    <span
                      className={`text-[10px] md:text-xs font-medium mt-1 md:mt-2 transition-colors duration-300 text-center leading-tight ${
                        isStepCompleted ? (isCompleted ? "text-green-600" : "text-blue-600") : "text-gray-400"
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Estimated Time Remaining */}
        {!isCompleted && (
          <div className="mt-6 bg-blue-50 rounded-xl p-4 border border-blue-100">
            <div className="flex items-center justify-center gap-3">
              <div className="p-2 bg-white rounded-lg shadow-sm">
                <Truck className="h-5 w-5 text-blue-600" />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Estimated Time Remaining</p>
                <div className="flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2">
                  <p className="text-lg font-bold text-blue-600">
                    {order.restaurant?.estimatedDeliveryTime || 30} minutes
                  </p>
                  {timeRemaining && (
                    <span className="text-sm bg-white text-blue-700 px-2 py-1 rounded-full font-medium border">
                      ({timeRemaining} left)
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default OrderStatusHeader
