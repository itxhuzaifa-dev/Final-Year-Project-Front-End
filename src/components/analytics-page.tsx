"use client"

import type React from "react"
import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  TrendingUp,
  DollarSign,
  ShoppingBag,
  Clock,
  Calendar,
  Star,
  BarChart3,
  PieChart,
  Activity,
  Target,
  Award,
  Zap,
} from "lucide-react"

// Define your types based on your MERN backend
interface CartItem {
  name: string
  price: number
  quantity: number
}

interface DeliveryDetails {
  city: string
  email: string
}

interface Order {
  _id: string
  totalAmount: number
  status: string
  createdAt: string
  cartItems: CartItem[]
  deliveryDetails: DeliveryDetails
  deliveryPrice?: number
}

interface Restaurant {
  estimatedDeliveryTime?: number
}

interface Props {
  orders: Order[]
  restaurant?: Restaurant
}

const CHART_COLORS = {
  primary: "#3B82F6",
  secondary: "#10B981",
  accent: "#F59E0B",
  danger: "#EF4444",
  purple: "#8B5CF6",
  pink: "#EC4899",
  indigo: "#6366F1",
  teal: "#14B8A6",
}

const STATUS_COLORS = {
  placed: "#3B82F6",
  awaitingConfirmation: "#F59E0B",
  inProgress: "#8B5CF6",
  outForDelivery: "#EC4899",
  delivered: "#10B981",
}

const AnalyticsPage: React.FC<Props> = ({ orders = [], restaurant }) => {
  const [timeRange, setTimeRange] = useState<"today" | "week" | "month" | "all">("week")

  // Ensure orders is always an array
  const safeOrders = orders || []

  // Filter orders based on time range
  const filteredOrders = useMemo(() => {
    if (timeRange === "all") return safeOrders

    const now = new Date()
    return safeOrders.filter((order) => {
      const orderDate = new Date(order.createdAt)

      switch (timeRange) {
        case "today":
          return orderDate.toDateString() === now.toDateString()
        case "week":
          const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
          return orderDate >= weekAgo
        case "month":
          const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
          return orderDate >= monthAgo
        default:
          return true
      }
    })
  }, [safeOrders, timeRange])

  // Calculate analytics with enhanced data and proper null checks
  const analytics = useMemo(() => {
    // Helper function to safely convert to number
    const safeNumber = (value: any): number => {
      const num = Number(value)
      return isNaN(num) ? 0 : num
    }

    const totalRevenue = filteredOrders.reduce((sum, order) => {
      const orderTotal = safeNumber(order.totalAmount)
      return sum + orderTotal
    }, 0)

    const totalOrders = filteredOrders.length
    const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0

    // Order status breakdown with colors
    const statusBreakdown = filteredOrders.reduce(
      (acc, order) => {
        const status = order.status || "unknown"
        if (!acc[status]) {
          acc[status] = {
            count: 0,
            displayName: status.replace(/([A-Z])/g, " $1").trim(),
            color: STATUS_COLORS[status as keyof typeof STATUS_COLORS] || CHART_COLORS.primary,
          }
        }
        acc[status].count += 1
        return acc
      },
      {} as Record<string, any>,
    )

    // Popular items with enhanced data and null checks
    const itemCounts = filteredOrders.reduce(
      (acc, order) => {
        // Ensure cartItems exists and is an array
        const cartItems = Array.isArray(order.cartItems) ? order.cartItems : []

        cartItems.forEach((item) => {
          // Ensure item has required properties
          const itemName = item.name || "Unknown Item"
          const itemPrice = safeNumber(item.price)
          const itemQuantity = safeNumber(item.quantity)

          if (!acc[itemName]) {
            acc[itemName] = { count: 0, revenue: 0 }
          }

          acc[itemName].count += itemQuantity

          // Calculate revenue properly - if item has individual price, use it
          // Otherwise, calculate proportional revenue from order total
          let itemRevenue = 0

          if (itemPrice > 0) {
            // Use individual item price if available and valid
            itemRevenue = itemPrice * itemQuantity
          } else {
            // Calculate proportional revenue from order total
            const totalItemsInOrder = cartItems.reduce((sum, cartItem) => sum + safeNumber(cartItem.quantity), 0)
            if (totalItemsInOrder > 0) {
              // Exclude delivery price from order total for item revenue calculation
              const orderItemsTotal = safeNumber(order.totalAmount) - (safeNumber(order.deliveryPrice) || 0)
              const itemProportion = itemQuantity / totalItemsInOrder
              itemRevenue = orderItemsTotal * itemProportion
            }
          }

          acc[itemName].revenue += itemRevenue

          // Debug log to check values (remove in production)
          console.log(
            `Item: ${itemName}, Individual Price: ${itemPrice}, Quantity: ${itemQuantity}, Calculated Revenue: ${itemRevenue}, Total Revenue: ${acc[itemName].revenue}`,
          )
        })
        return acc
      },
      {} as Record<string, any>,
    )

    const popularItems = Object.entries(itemCounts)
      .sort(([, a], [, b]) => (b as any).count - (a as any).count)
      .slice(0, 5)
      .map(([name, data], index) => ({
        name,
        count: (data as any).count || 0,
        revenue: Math.max(0, safeNumber((data as any).revenue)), // Ensure non-negative revenue
        color: Object.values(CHART_COLORS)[index % Object.values(CHART_COLORS).length],
      }))

    // Delivery locations with enhanced data and null checks
    const locationCounts = filteredOrders.reduce(
      (acc, order) => {
        // Ensure deliveryDetails exists
        const deliveryDetails = order.deliveryDetails || {}
        const city = deliveryDetails.city || "Unknown Location"
        const orderTotal = safeNumber(order.totalAmount)

        if (!acc[city]) {
          acc[city] = { count: 0, revenue: 0 }
        }
        acc[city].count += 1
        acc[city].revenue += orderTotal
        return acc
      },
      {} as Record<string, any>,
    )

    const topLocations = Object.entries(locationCounts)
      .sort(([, a], [, b]) => (b as any).count - (a as any).count)
      .slice(0, 5)
      .map(([name, data], index) => ({
        name,
        count: (data as any).count,
        revenue: (data as any).revenue,
        color: Object.values(CHART_COLORS)[index % Object.values(CHART_COLORS).length],
      }))

    // Revenue trend (last 7 days)
    const revenueTrend = Array.from({ length: 7 }, (_, i) => {
      const date = new Date()
      date.setDate(date.getDate() - (6 - i))
      const dayOrders = filteredOrders.filter(
        (order) => new Date(order.createdAt).toDateString() === date.toDateString(),
      )
      const dayRevenue = dayOrders.reduce((sum, order) => sum + safeNumber(order.totalAmount), 0)

      return {
        date: date.toLocaleDateString("en-US", { weekday: "short" }),
        revenue: dayRevenue,
        orders: dayOrders.length,
      }
    })

    const maxRevenue = Math.max(...revenueTrend.map((d) => d.revenue), 1)

    // Customer insights with null checks
    const customerEmails = filteredOrders
      .map((order) => order.deliveryDetails?.email)
      .filter((email) => email && typeof email === "string")

    const uniqueCustomers = new Set(customerEmails).size
    const repeatCustomers = Math.max(0, filteredOrders.length - uniqueCustomers)
    const ordersPerCustomer = uniqueCustomers > 0 ? filteredOrders.length / uniqueCustomers : 0

    return {
      totalRevenue,
      totalOrders,
      averageOrderValue,
      statusBreakdown,
      popularItems,
      topLocations,
      revenueTrend,
      maxRevenue,
      uniqueCustomers,
      repeatCustomers,
      ordersPerCustomer,
      avgDeliveryTime: restaurant?.estimatedDeliveryTime || 30,
    }
  }, [filteredOrders, restaurant])

  if (!safeOrders.length && orders === undefined) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading analytics...</p>
        </div>
      </div>
    )
  }

  const maxItemCount = Math.max(...analytics.popularItems.map((item) => item.count), 1)
  const maxLocationCount = Math.max(...analytics.topLocations.map((loc) => loc.count), 1)

  return (
    <div className="min-h-screen bg-gray-50 p-3 sm:p-4 lg:p-6">
      <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg sm:rounded-xl p-4 sm:p-6 text-white shadow-lg">
          <div className="flex flex-col space-y-4 sm:flex-row sm:justify-between sm:items-center sm:space-y-0">
            <div className="space-y-1 sm:space-y-2">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold">Analytics Dashboard</h2>
              <p className="text-sm sm:text-base text-blue-100">
                Track your restaurant's performance with beautiful insights
              </p>
            </div>

            <div className="w-full sm:w-auto">
              <Select value={timeRange} onValueChange={(value) => setTimeRange(value as typeof timeRange)}>
                <SelectTrigger className="w-full sm:w-48 bg-white text-gray-800 border-0">
                  <Calendar className="h-4 w-4 mr-2 flex-shrink-0" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">📅 Today</SelectItem>
                  <SelectItem value="week">📅 This Week</SelectItem>
                  <SelectItem value="month">📅 This Month</SelectItem>
                  <SelectItem value="all">📅 All Time</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-3 sm:p-4">
              <div className="flex items-center justify-between text-white">
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm font-medium opacity-90 truncate">Total Revenue</p>
                  <p className="text-lg sm:text-xl lg:text-2xl font-bold truncate">
                    PKR {(analytics.totalRevenue / 100).toFixed(2)}
                  </p>
                  <p className="text-xs opacity-75 mt-1 truncate">
                    {timeRange === "all" ? "All time" : `This ${timeRange}`}
                  </p>
                </div>
                <div className="bg-white bg-opacity-20 rounded-lg p-2 sm:p-3 flex-shrink-0 ml-2">
                  <DollarSign className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6" />
                </div>
              </div>
            </div>
            <div className="p-3 sm:p-4 bg-green-50">
              <div className="flex items-center gap-2 text-green-700">
                <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                <span className="text-xs sm:text-sm font-medium truncate">Revenue Growth</span>
              </div>
            </div>
          </Card>

          <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-3 sm:p-4">
              <div className="flex items-center justify-between text-white">
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm font-medium opacity-90 truncate">Total Orders</p>
                  <p className="text-lg sm:text-xl lg:text-2xl font-bold">{analytics.totalOrders}</p>
                  <p className="text-xs opacity-75 mt-1 truncate">
                    Orders {timeRange === "all" ? "all time" : `this ${timeRange}`}
                  </p>
                </div>
                <div className="bg-white bg-opacity-20 rounded-lg p-2 sm:p-3 flex-shrink-0 ml-2">
                  <ShoppingBag className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6" />
                </div>
              </div>
            </div>
            <div className="p-3 sm:p-4 bg-blue-50">
              <div className="flex items-center gap-2 text-blue-700">
                <Activity className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                <span className="text-xs sm:text-sm font-medium truncate">Order Activity</span>
              </div>
            </div>
          </Card>

          <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-3 sm:p-4">
              <div className="flex items-center justify-between text-white">
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm font-medium opacity-90 truncate">Avg Order Value</p>
                  <p className="text-lg sm:text-xl lg:text-2xl font-bold truncate">
                    PKR {(analytics.averageOrderValue / 100).toFixed(2)}
                  </p>
                  <p className="text-xs opacity-75 mt-1 truncate">Per order average</p>
                </div>
                <div className="bg-white bg-opacity-20 rounded-lg p-2 sm:p-3 flex-shrink-0 ml-2">
                  <Target className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6" />
                </div>
              </div>
            </div>
            <div className="p-3 sm:p-4 bg-purple-50">
              <div className="flex items-center gap-2 text-purple-700">
                <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                <span className="text-xs sm:text-sm font-medium truncate">Value Optimization</span>
              </div>
            </div>
          </Card>

          <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-3 sm:p-4">
              <div className="flex items-center justify-between text-white">
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm font-medium opacity-90 truncate">Avg Delivery Time</p>
                  <p className="text-lg sm:text-xl lg:text-2xl font-bold">{analytics.avgDeliveryTime}min</p>
                  <p className="text-xs opacity-75 mt-1 truncate">Estimated delivery</p>
                </div>
                <div className="bg-white bg-opacity-20 rounded-lg p-2 sm:p-3 flex-shrink-0 ml-2">
                  <Zap className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6" />
                </div>
              </div>
            </div>
            <div className="p-3 sm:p-4 bg-orange-50">
              <div className="flex items-center gap-2 text-orange-700">
                <Clock className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                <span className="text-xs sm:text-sm font-medium truncate">Delivery Speed</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Revenue Trend Chart */}
        <Card className="shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-gray-50 to-gray-100 p-3 sm:p-4 lg:p-6">
            <CardTitle className="flex items-center gap-2 text-sm sm:text-base lg:text-lg">
              <BarChart3 className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 flex-shrink-0" />
              <span className="truncate">Revenue Trend (Last 7 Days)</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-3 sm:p-4 lg:p-6">
            <div className="space-y-3 sm:space-y-4">
              {analytics.revenueTrend.map((day, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center gap-3">
                    <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
                      <div className="w-6 h-6 sm:w-8 sm:h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-xs sm:text-sm font-bold text-blue-600">{day.date}</span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-semibold text-gray-800 text-sm sm:text-base truncate">
                          PKR {(day.revenue / 100).toFixed(2)}
                        </div>
                        <div className="text-xs sm:text-sm text-gray-600">{day.orders} orders</div>
                      </div>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="w-full bg-gray-200 rounded-full h-2 sm:h-3 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${(day.revenue / analytics.maxRevenue) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Charts and Details */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6">
          {/* Popular Items */}
          <Card className="shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-gray-50 to-gray-100 p-3 sm:p-4 lg:p-6">
              <CardTitle className="flex items-center gap-2 text-sm sm:text-base lg:text-lg">
                <Award className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-600 flex-shrink-0" />
                <span className="truncate">Popular Items</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 sm:p-4 lg:p-6">
              <div className="space-y-3 sm:space-y-4">
                {analytics.popularItems.map((item, index) => (
                  <div key={item.name} className="space-y-2">
                    <div className="flex justify-between items-center gap-3">
                      <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
                        <div className="w-6 h-6 sm:w-8 sm:h-8 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-xs sm:text-sm font-bold text-yellow-800">{index + 1}</span>
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="font-semibold text-gray-800 text-sm sm:text-base truncate">{item.name}</div>
                          <div className="text-xs sm:text-sm text-gray-600">
                            PKR {item.revenue > 0 ? (item.revenue / 100).toFixed(2) : "0.00"} revenue
                          </div>
                        </div>
                      </div>
                      <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 text-xs flex-shrink-0">
                        {item.count} sold
                      </Badge>
                    </div>
                    <div className="relative">
                      <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-1000 ease-out"
                          style={{
                            width: `${(item.count / maxItemCount) * 100}%`,
                            backgroundColor: item.color,
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
                {analytics.popularItems.length === 0 && (
                  <div className="text-center py-6 sm:py-8 text-gray-500">
                    <Star className="h-8 w-8 sm:h-12 sm:w-12 mx-auto mb-4 text-gray-400" />
                    <p className="text-sm sm:text-base">No items data available</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Order Status Breakdown */}
          <Card className="shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-gray-50 to-gray-100 p-3 sm:p-4 lg:p-6">
              <CardTitle className="flex items-center gap-2 text-sm sm:text-base lg:text-lg">
                <PieChart className="h-4 w-4 sm:h-5 sm:w-5 text-purple-600 flex-shrink-0" />
                <span className="truncate">Order Status Breakdown</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 sm:p-4 lg:p-6">
              <div className="space-y-3 sm:space-y-4">
                {Object.entries(analytics.statusBreakdown).map(([status, data]) => (
                  <div key={status} className="space-y-2">
                    <div className="flex justify-between items-center gap-3">
                      <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
                        <div
                          className="w-3 h-3 sm:w-4 sm:h-4 rounded-full flex-shrink-0"
                          style={{ backgroundColor: data.color }}
                        ></div>
                        <Badge variant="outline" className="capitalize font-medium text-xs sm:text-sm truncate">
                          {data.displayName}
                        </Badge>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="font-semibold text-sm sm:text-base">{data.count}</div>
                        <div className="text-xs sm:text-sm text-gray-600">
                          {analytics.totalOrders > 0 ? ((data.count / analytics.totalOrders) * 100).toFixed(1) : "0"}%
                        </div>
                      </div>
                    </div>
                    <div className="relative">
                      <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-1000 ease-out"
                          style={{
                            width: `${analytics.totalOrders > 0 ? (data.count / analytics.totalOrders) * 100 : 0}%`,
                            backgroundColor: data.color,
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
                {Object.keys(analytics.statusBreakdown).length === 0 && (
                  <div className="text-center py-6 sm:py-8 text-gray-500">
                    <PieChart className="h-8 w-8 sm:h-12 sm:w-12 mx-auto mb-4 text-gray-400" />
                    <p className="text-sm sm:text-base">No status data available</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default AnalyticsPage
