"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { useState, useMemo } from "react"
import {
  Download,
  FileText,
  Calendar,
  Search,
  Filter,
  TrendingUp,
  DollarSign,
  BarChart3,
  PieChart,
  Star,
  Trophy,
  Target,
  Sparkles,
  ArrowRight,
  Zap,
  Activity,
} from "lucide-react"
import type { Order, Restaurant } from "@/types"

type Props = {
  orders: Order[]
  restaurant?: Restaurant
}

type ReportType = "sales" | "orders" | "customers" | "items"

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

const ReportsPage = ({ orders = [], restaurant }: Props) => {
  const [reportType, setReportType] = useState<ReportType>("sales")
  const [timeRange, setTimeRange] = useState<"today" | "week" | "month" | "all">("month")
  const [searchQuery, setSearchQuery] = useState("")
  const [isAnimating, setIsAnimating] = useState(false)

  // Ensure orders is always an array
  const safeOrders = orders || []

  // Filter orders based on time range
  const filteredOrders = useMemo(() => {
    let filtered = safeOrders

    if (timeRange !== "all") {
      const now = new Date()
      filtered = safeOrders.filter((order) => {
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
    }

    // Apply search filter
    if (searchQuery) {
      const searchLower = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (order) =>
          order.deliveryDetails.name.toLowerCase().includes(searchLower) ||
          order._id?.toLowerCase().includes(searchLower) ||
          order.deliveryDetails.city.toLowerCase().includes(searchLower),
      )
    }

    return filtered
  }, [safeOrders, timeRange, searchQuery])

  // Generate report data based on type
  const reportData = useMemo(() => {
    switch (reportType) {
      case "sales":
        // Group sales by date for visualization
        const salesByDate = filteredOrders.reduce(
          (acc, order) => {
            const date = new Date(order.createdAt).toLocaleDateString()
            if (!acc[date]) {
              acc[date] = { date, revenue: 0, orders: 0 }
            }
            acc[date].revenue += order.totalAmount
            acc[date].orders += 1
            return acc
          },
          {} as Record<string, any>,
        )

        const salesData = Object.values(salesByDate).slice(-7) // Last 7 days
        const maxSalesRevenue = Math.max(...salesData.map((d: any) => d.revenue), 1)

        return {
          title: "Sales Report",
          summary: {
            totalRevenue: filteredOrders.reduce((sum, order) => sum + order.totalAmount, 0),
            totalOrders: filteredOrders.length,
            averageOrderValue:
              filteredOrders.length > 0
                ? filteredOrders.reduce((sum, order) => sum + order.totalAmount, 0) / filteredOrders.length
                : 0,
          },
          chartData: salesData.map((d: any) => ({
            ...d,
            percentage: (d.revenue / maxSalesRevenue) * 100,
          })),
          data: filteredOrders.map((order) => ({
            id: order._id?.slice(-6).toUpperCase() || "N/A",
            date: new Date(order.createdAt).toLocaleDateString(),
            customer: order.deliveryDetails.name,
            amount: order.totalAmount,
            status: order.status,
          })),
        }

      case "orders":
        // Group orders by status
        const ordersByStatus = filteredOrders.reduce(
          (acc, order) => {
            const status = order.status
            if (!acc[status]) {
              acc[status] = { name: status, value: 0, displayName: status.replace(/([A-Z])/g, " $1").trim() }
            }
            acc[status].value += 1
            return acc
          },
          {} as Record<string, any>,
        )

        const statusData = Object.values(ordersByStatus)
        const totalOrders = statusData.reduce((sum: number, item: any) => sum + item.value, 0)

        return {
          title: "Orders Report",
          summary: {
            totalOrders: filteredOrders.length,
            pendingOrders: filteredOrders.filter((o) => o.status === "placed" || o.status === "awaitingConfirmation")
              .length,
            completedOrders: filteredOrders.filter((o) => o.status === "delivered").length,
          },
          chartData: statusData.map((item: any) => ({
            ...item,
            percentage: totalOrders > 0 ? (item.value / totalOrders) * 100 : 0,
            color: STATUS_COLORS[item.name as keyof typeof STATUS_COLORS] || CHART_COLORS.primary,
          })),
          data: filteredOrders.map((order) => ({
            id: order._id?.slice(-6).toUpperCase() || "N/A",
            date: new Date(order.createdAt).toLocaleDateString(),
            customer: order.deliveryDetails.name,
            items: order.cartItems.length,
            status: order.status,
            city: order.deliveryDetails.city,
          })),
        }

      case "customers":
        const customerData = filteredOrders.reduce(
          (acc, order) => {
            const email = order.deliveryDetails.email
            if (!acc[email]) {
              acc[email] = {
                name: order.deliveryDetails.name,
                email: email,
                city: order.deliveryDetails.city,
                orders: 0,
                totalSpent: 0,
                lastOrder: order.createdAt,
              }
            }
            acc[email].orders += 1
            acc[email].totalSpent += order.totalAmount
            if (new Date(order.createdAt) > new Date(acc[email].lastOrder)) {
              acc[email].lastOrder = order.createdAt
            }
            return acc
          },
          {} as Record<string, any>,
        )

        // Top customers by spending
        const topCustomers = Object.values(customerData)
          .sort((a: any, b: any) => b.totalSpent - a.totalSpent)
          .slice(0, 5)

        const maxCustomerSpent = Math.max(...topCustomers.map((c: any) => c.totalSpent), 1)

        return {
          title: "Customers Report",
          summary: {
            totalCustomers: Object.keys(customerData).length,
            repeatCustomers: Object.values(customerData).filter((c: any) => c.orders > 1).length,
            averageOrdersPerCustomer:
              Object.keys(customerData).length > 0 ? filteredOrders.length / Object.keys(customerData).length : 0,
          },
          chartData: topCustomers.map((customer: any, index: number) => ({
            name: customer.name.length > 15 ? customer.name.substring(0, 15) + "..." : customer.name,
            totalSpent: customer.totalSpent,
            orders: customer.orders,
            percentage: (customer.totalSpent / maxCustomerSpent) * 100,
            color: Object.values(CHART_COLORS)[index % Object.values(CHART_COLORS).length],
          })),
          data: Object.values(customerData).map((customer: any) => ({
            name: customer.name,
            email: customer.email,
            city: customer.city,
            orders: customer.orders,
            totalSpent: customer.totalSpent,
            lastOrder: new Date(customer.lastOrder).toLocaleDateString(),
          })),
        }

      case "items":
        const itemData = filteredOrders.reduce(
          (acc, order) => {
            order.cartItems.forEach((item) => {
              if (!acc[item.name]) {
                acc[item.name] = {
                  name: item.name,
                  quantity: 0,
                  revenue: 0,
                  orders: new Set(), // Use Set to track unique orders
                }
              }
              acc[item.name].quantity += item.quantity || 0

              // Calculate revenue from the order total proportionally
              // Since cart items might not have individual prices, we need to calculate differently
              const itemQuantity = item.quantity || 0
              const totalItemsInOrder = order.cartItems.reduce((sum, cartItem) => sum + (cartItem.quantity || 0), 0)

              // If we have individual item price, use it; otherwise calculate proportionally from order total
              let itemRevenue = 0
              if (item.price && typeof item.price === "number" && item.price > 0) {
                // Use individual item price if available
                itemRevenue = item.price * itemQuantity
              } else if (totalItemsInOrder > 0) {
                // Calculate proportional revenue from order total (excluding delivery)
                const orderItemsTotal = order.totalAmount - (order.deliveryPrice || 0)
                const itemProportion = itemQuantity / totalItemsInOrder
                itemRevenue = orderItemsTotal * itemProportion
              }

              acc[item.name].revenue += itemRevenue
              acc[item.name].orders.add(order._id) // Add order ID to set
            })
            return acc
          },
          {} as Record<string, any>,
        )

        // Convert Sets to counts and ensure all values are numbers
        const processedItemData = Object.values(itemData).map((item: any) => ({
          ...item,
          orders: item.orders.size, // Convert Set to count
          quantity: item.quantity || 0,
          revenue: item.revenue || 0,
        }))

        // Top selling items - ensure we have valid data
        const topItems = processedItemData
          .filter((item: any) => item.quantity > 0) // Only include items with sales
          .sort((a: any, b: any) => (b.quantity || 0) - (a.quantity || 0))
          .slice(0, 8)

        const maxQuantity = Math.max(...topItems.map((item: any) => item.quantity || 0), 1)
        const maxItemRevenue = Math.max(...topItems.map((item: any) => item.revenue || 0), 1)

        // Calculate totals safely
        const totalQuantitySold = processedItemData.reduce((sum: number, item: any) => sum + (item.quantity || 0), 0)
        const totalItemRevenue = processedItemData.reduce((sum: number, item: any) => sum + (item.revenue || 0), 0)
        const topSellingItem =
          processedItemData.length > 0
            ? processedItemData.sort((a: any, b: any) => (b.quantity || 0) - (a.quantity || 0))[0]?.name || "N/A"
            : "N/A"

        return {
          title: "Menu Items Report",
          summary: {
            totalItems: Object.keys(itemData).length,
            totalQuantitySold: totalQuantitySold,
            topSellingItem: topSellingItem,
            totalRevenue: totalItemRevenue,
          },
          chartData: topItems.map((item: any, index: number) => ({
            name: item.name && item.name.length > 20 ? item.name.substring(0, 20) + "..." : item.name || "Unknown Item",
            quantity: item.quantity || 0,
            revenue: item.revenue || 0,
            quantityPercentage: maxQuantity > 0 ? ((item.quantity || 0) / maxQuantity) * 100 : 0,
            revenuePercentage: maxItemRevenue > 0 ? ((item.revenue || 0) / maxItemRevenue) * 100 : 0,
            color: Object.values(CHART_COLORS)[index % Object.values(CHART_COLORS).length],
          })),
          data: processedItemData
            .sort((a: any, b: any) => (b.quantity || 0) - (a.quantity || 0))
            .map((item: any) => ({
              name: item.name || "Unknown Item",
              quantity: item.quantity || 0,
              revenue: item.revenue || 0,
              avgPrice: (item.quantity || 0) > 0 ? (item.revenue || 0) / (item.quantity || 0) : 0,
              orders: item.orders || 0,
            })),
        }

      default:
        return { title: "", summary: {}, data: [], chartData: [] }
    }
  }, [reportType, filteredOrders])

  if (!safeOrders.length && orders === undefined) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="relative">
            <div className="w-12 h-12 sm:w-16 sm:h-16 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin mx-auto mb-4 sm:mb-6"></div>
            <div
              className="absolute inset-0 w-12 h-12 sm:w-16 sm:h-16 border-4 border-transparent border-t-blue-400 rounded-full animate-spin mx-auto"
              style={{ animationDirection: "reverse", animationDuration: "1.5s" }}
            ></div>
          </div>
          <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">Loading Reports...</h3>
          <p className="text-sm sm:text-base text-gray-600">Analyzing your restaurant data</p>
        </div>
      </div>
    )
  }

  const exportToCSV = () => {
    if (reportData.data.length === 0) return

    setIsAnimating(true)
    setTimeout(() => setIsAnimating(false), 1000)

    const headers = Object.keys(reportData.data[0] || {})
    const csvContent = [
      headers.join(","),
      ...reportData.data.map((row: any) => headers.map((header) => `"${row[header]}"`).join(",")),
    ].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${reportType}-report-${new Date().toISOString().split("T")[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const renderChart = () => {
    if (!reportData.chartData || reportData.chartData.length === 0) {
      return (
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-100 via-blue-100 to-indigo-100 opacity-50 animate-pulse"></div>
          <div className="relative flex flex-col items-center justify-center h-48 sm:h-64 text-gray-500 bg-white/80 backdrop-blur-sm rounded-xl sm:rounded-2xl border-2 border-dashed border-gray-300">
            <div className="relative">
              <BarChart3 className="h-12 w-12 sm:h-16 sm:w-16 mb-4 text-gray-400" />
              <Sparkles className="absolute -top-2 -right-2 h-4 w-4 sm:h-6 sm:w-6 text-purple-400 animate-bounce" />
            </div>
            <p className="text-base sm:text-lg font-medium mb-2 text-center px-4">
              No data available for visualization
            </p>
            <p className="text-xs sm:text-sm text-center max-w-md px-4">
              Try adjusting your filters or check back when you have more orders to analyze
            </p>
          </div>
        </div>
      )
    }

    switch (reportType) {
      case "sales":
        return (
          <div className="space-y-6 sm:space-y-8">
            <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
              <div className="p-2 sm:p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl sm:rounded-2xl shadow-lg">
                <TrendingUp className="h-4 w-4 sm:h-6 sm:w-6 text-white" />
              </div>
              <div>
                <h4 className="text-lg sm:text-xl font-bold text-gray-800">Daily Revenue Trend</h4>
                <p className="text-sm sm:text-base text-gray-600 hidden sm:block">
                  Track your sales performance over time
                </p>
              </div>
            </div>
            <div className="grid gap-3 sm:gap-6">
              {reportData.chartData.map((item: any, index: number) => (
                <div
                  key={index}
                  className="group relative overflow-hidden bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-blue-100 hover:shadow-xl sm:hover:shadow-2xl transition-all duration-500 hover:scale-[1.01] sm:hover:scale-[1.02]"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400/10 via-indigo-400/10 to-purple-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 sm:gap-0 mb-3 sm:mb-4">
                      <div className="flex items-center gap-2 sm:gap-3">
                        <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 shadow-lg"></div>
                        <span className="font-bold text-gray-800 text-base sm:text-lg">{item.date}</span>
                        <Zap className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-500 group-hover:animate-bounce" />
                      </div>
                      <div className="text-left sm:text-right">
                        <div className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                          PKR {(item.revenue / 100).toFixed(2)}
                        </div>
                        <div className="text-xs sm:text-sm text-gray-600 flex items-center gap-1">
                          <Activity className="w-2 h-2 sm:w-3 sm:h-3" />
                          {item.orders} orders
                        </div>
                      </div>
                    </div>
                    <div className="relative">
                      <div className="w-full bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full h-3 sm:h-4 overflow-hidden shadow-inner">
                        <div
                          className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full transition-all duration-1000 ease-out shadow-lg"
                          style={{ width: `${item.percentage}%` }}
                        ></div>
                      </div>
                      <div className="text-xs text-gray-500 mt-2 flex items-center gap-1">
                        <TrendingUp className="w-2 h-2 sm:w-3 sm:h-3" />
                        {item.percentage.toFixed(1)}% of peak day
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case "orders":
        return (
          <div className="space-y-6 sm:space-y-8">
            <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
              <div className="p-2 sm:p-3 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl sm:rounded-2xl shadow-lg">
                <PieChart className="h-4 w-4 sm:h-6 sm:w-6 text-white" />
              </div>
              <div>
                <h4 className="text-lg sm:text-xl font-bold text-gray-800">Order Status Distribution</h4>
                <p className="text-sm sm:text-base text-gray-600 hidden sm:block">
                  Visual breakdown of your order pipeline
                </p>
              </div>
            </div>

            {/* Mobile-First Pie Chart Visualization */}
            <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 items-center">
              {/* Pie Chart - Hidden on mobile, shown on larger screens */}
              <div className="relative hidden sm:block">
                <div className="w-64 h-64 sm:w-80 sm:h-80 relative">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <defs>
                      <filter id="glow">
                        <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                        <feMerge>
                          <feMergeNode in="coloredBlur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>
                    {reportData.chartData
                      .reduce((acc: any[], item: any, index: number) => {
                        const startAngle = acc.length > 0 ? acc[acc.length - 1].endAngle : 0
                        const angle = (item.percentage / 100) * 360
                        const endAngle = startAngle + angle

                        const x1 = 50 + 35 * Math.cos((startAngle * Math.PI) / 180)
                        const y1 = 50 + 35 * Math.sin((startAngle * Math.PI) / 180)
                        const x2 = 50 + 35 * Math.cos((endAngle * Math.PI) / 180)
                        const y2 = 50 + 35 * Math.sin((endAngle * Math.PI) / 180)

                        const largeArcFlag = angle > 180 ? 1 : 0

                        acc.push({
                          ...item,
                          startAngle,
                          endAngle,
                          path: `M 50 50 L ${x1} ${y1} A 35 35 0 ${largeArcFlag} 1 ${x2} ${y2} Z`,
                        })

                        return acc
                      }, [])
                      .map((slice: any, index: number) => (
                        <path
                          key={index}
                          d={slice.path}
                          fill={slice.color}
                          className="hover:opacity-80 transition-all duration-300 cursor-pointer"
                          stroke="white"
                          strokeWidth="2"
                          filter="url(#glow)"
                        />
                      ))}
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center bg-white/90 backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-lg">
                      <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                        {reportData.summary.totalOrders}
                      </div>
                      <div className="text-xs sm:text-sm text-gray-600 font-medium">Total Orders</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3 sm:space-y-4 flex-1 w-full">
                {reportData.chartData.map((item: any, index: number) => (
                  <div
                    key={index}
                    className="group flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-white rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-purple-200"
                  >
                    <div
                      className="w-4 h-4 sm:w-6 sm:h-6 rounded-full flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300"
                      style={{ backgroundColor: item.color }}
                    ></div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-gray-800 capitalize text-sm sm:text-lg truncate">
                        {item.displayName}
                      </div>
                      <div className="text-xs sm:text-sm text-gray-600 flex items-center gap-1">
                        <Activity className="w-2 h-2 sm:w-3 sm:h-3 flex-shrink-0" />
                        {item.value} orders
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="text-lg sm:text-xl font-bold text-gray-800">{item.percentage.toFixed(1)}%</div>
                      <div className="w-12 sm:w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-1000 ease-out"
                          style={{
                            width: `${item.percentage}%`,
                            backgroundColor: item.color,
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )

      case "customers":
        return (
          <div className="space-y-6 sm:space-y-8">
            <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
              <div className="p-2 sm:p-3 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-xl sm:rounded-2xl shadow-lg">
                <Trophy className="h-4 w-4 sm:h-6 sm:w-6 text-white" />
              </div>
              <div>
                <h4 className="text-lg sm:text-xl font-bold text-gray-800">Top Customers by Spending</h4>
                <p className="text-sm sm:text-base text-gray-600 hidden sm:block">Your most valuable customers</p>
              </div>
            </div>
            <div className="space-y-4 sm:space-y-6">
              {reportData.chartData.map((item: any, index: number) => (
                <div
                  key={index}
                  className="group relative overflow-hidden bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-gray-200 hover:shadow-xl sm:hover:shadow-2xl transition-all duration-500 hover:scale-[1.01] sm:hover:scale-[1.02]"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-50 via-orange-50 to-red-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative flex items-center gap-3 sm:gap-6">
                    <div className="relative flex-shrink-0">
                      <div className="flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 text-white font-bold text-lg sm:text-xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                        {index + 1}
                      </div>
                      <div className="absolute -top-1 -right-1 w-4 h-4 sm:w-6 sm:h-6 bg-gradient-to-br from-yellow-300 to-orange-400 rounded-full flex items-center justify-center">
                        <Star className="w-2 h-2 sm:w-3 sm:h-3 text-white" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 sm:gap-0 mb-2 sm:mb-3">
                        <div className="min-w-0">
                          <div className="text-lg sm:text-xl font-bold text-gray-800 mb-1 truncate">{item.name}</div>
                          <div className="text-xs sm:text-sm text-gray-600 flex items-center gap-1">
                            <Activity className="w-2 h-2 sm:w-3 sm:h-3 flex-shrink-0" />
                            {item.orders} orders placed
                          </div>
                        </div>
                        <div className="text-left sm:text-right flex-shrink-0">
                          <div className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                            PKR {(item.totalSpent / 100).toFixed(2)}
                          </div>
                          <div className="text-xs sm:text-sm text-gray-500">Total spent</div>
                        </div>
                      </div>
                      <div className="relative">
                        <div className="w-full bg-gradient-to-r from-gray-100 to-gray-200 rounded-full h-2 sm:h-3 overflow-hidden shadow-inner">
                          <div
                            className="h-full rounded-full transition-all duration-1000 ease-out shadow-lg"
                            style={{
                              width: `${item.percentage}%`,
                              background: `linear-gradient(90deg, ${item.color}, ${item.color}dd)`,
                            }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case "items":
        return (
          <div className="space-y-8 sm:space-y-12">
            <div className="space-y-6 sm:space-y-8">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="p-2 sm:p-3 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-xl sm:rounded-2xl shadow-lg">
                  <Star className="h-4 w-4 sm:h-6 sm:w-6 text-white" />
                </div>
                <div>
                  <h4 className="text-lg sm:text-xl font-bold text-gray-800">Top Items by Quantity Sold</h4>
                  <p className="text-sm sm:text-base text-gray-600 hidden sm:block">Your best-selling menu items</p>
                </div>
              </div>
              <div className="grid gap-4 sm:gap-6">
                {reportData.chartData.map((item: any, index: number) => (
                  <div
                    key={index}
                    className="group relative overflow-hidden bg-gradient-to-r from-yellow-50 via-orange-50 to-red-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-yellow-100 hover:shadow-xl sm:hover:shadow-2xl transition-all duration-500 hover:scale-[1.01] sm:hover:scale-[1.02]"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/10 via-orange-400/10 to-red-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="relative flex items-center gap-3 sm:gap-6">
                      <div className="relative flex-shrink-0">
                        <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-br from-yellow-500 to-orange-600 text-white font-bold text-sm sm:text-lg shadow-lg group-hover:scale-110 transition-transform duration-300">
                          {index + 1}
                        </div>
                        <div className="absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 bg-gradient-to-br from-yellow-300 to-orange-400 rounded-full flex items-center justify-center">
                          <Sparkles className="w-1.5 h-1.5 sm:w-2 sm:h-2 text-white" />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 sm:gap-0 mb-2 sm:mb-3">
                          <span className="text-base sm:text-xl font-bold text-gray-800 truncate">{item.name}</span>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
                              {item.quantity}
                            </span>
                            <span className="text-xs sm:text-sm text-gray-600">sold</span>
                          </div>
                        </div>
                        <div className="relative">
                          <div className="w-full bg-gradient-to-r from-yellow-100 to-orange-100 rounded-full h-3 sm:h-4 overflow-hidden shadow-inner">
                            <div
                              className="h-full bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 rounded-full transition-all duration-1000 ease-out shadow-lg"
                              style={{ width: `${item.quantityPercentage}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6 sm:space-y-8">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="p-2 sm:p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl sm:rounded-2xl shadow-lg">
                  <Target className="h-4 w-4 sm:h-6 sm:w-6 text-white" />
                </div>
                <div>
                  <h4 className="text-lg sm:text-xl font-bold text-gray-800">Top Items by Revenue</h4>
                  <p className="text-sm sm:text-base text-gray-600 hidden sm:block">Your highest earning menu items</p>
                </div>
              </div>
              <div className="grid gap-4 sm:gap-6">
                {reportData.chartData.map((item: any, index: number) => (
                  <div
                    key={index}
                    className="group relative overflow-hidden bg-gradient-to-r from-green-50 via-emerald-50 to-teal-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-green-100 hover:shadow-xl sm:hover:shadow-2xl transition-all duration-500 hover:scale-[1.01] sm:hover:scale-[1.02]"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-green-400/10 via-emerald-400/10 to-teal-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="relative flex items-center gap-3 sm:gap-6">
                      <div className="relative flex-shrink-0">
                        <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 text-white font-bold text-sm sm:text-lg shadow-lg group-hover:scale-110 transition-transform duration-300">
                          {index + 1}
                        </div>
                        <div className="absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 bg-gradient-to-br from-green-300 to-emerald-400 rounded-full flex items-center justify-center">
                          <DollarSign className="w-1.5 h-1.5 sm:w-2 sm:h-2 text-white" />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 sm:gap-0 mb-2 sm:mb-3">
                          <span className="text-base sm:text-xl font-bold text-gray-800 truncate">{item.name}</span>
                          <div className="text-left sm:text-right flex-shrink-0">
                            <div className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                              PKR {(item.revenue / 100).toFixed(2)}
                            </div>
                            <div className="text-xs sm:text-sm text-gray-600">Revenue</div>
                          </div>
                        </div>
                        <div className="relative">
                          <div className="w-full bg-gradient-to-r from-green-100 to-emerald-100 rounded-full h-3 sm:h-4 overflow-hidden shadow-inner">
                            <div
                              className="h-full bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 rounded-full transition-all duration-1000 ease-out shadow-lg"
                              style={{ width: `${item.revenuePercentage}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6 lg:space-y-8 p-0 sm:p-4 lg:p-6">
        {/* Enhanced Header */}
        <div className="relative overflow-hidden bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 text-white shadow-xl sm:shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/90 via-blue-600/90 to-indigo-600/90"></div>
          <div className="absolute top-0 right-0 w-48 h-48 sm:w-96 sm:h-96 bg-white/10 rounded-full -translate-y-24 translate-x-24 sm:-translate-y-48 sm:translate-x-48"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 sm:w-64 sm:h-64 bg-white/5 rounded-full translate-y-16 -translate-x-16 sm:translate-y-32 sm:-translate-x-32"></div>

          <div className="relative flex flex-col gap-4 sm:gap-6">
            <div>
              <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                <div className="p-2 sm:p-3 bg-white/20 backdrop-blur-sm rounded-xl sm:rounded-2xl">
                  <BarChart3 className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-1 sm:mb-2">Reports & Analytics</h2>
                  <p className="text-purple-100 text-sm sm:text-base lg:text-lg">
                    Generate detailed insights for your restaurant performance
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-purple-200">
                <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 animate-pulse" />
                <span className="text-xs sm:text-sm">Real-time data visualization</span>
              </div>
            </div>

            <div className="flex justify-end">
              <Button
                onClick={exportToCSV}
                className={`relative overflow-hidden bg-white/20 backdrop-blur-sm text-white border border-white/30 hover:bg-white/30 transition-all duration-300 rounded-xl sm:rounded-2xl px-4 py-2 sm:px-6 sm:py-3 ${
                  isAnimating ? "animate-pulse" : ""
                }`}
                disabled={reportData.data.length === 0}
              >
                <div className="flex items-center gap-2">
                  <Download className={`h-3 w-3 sm:h-4 sm:w-4 ${isAnimating ? "animate-bounce" : ""}`} />
                  <span className="font-semibold text-sm sm:text-base">Export CSV</span>
                  <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </Button>
            </div>
          </div>
        </div>

        {/* Enhanced Filters */}
        <Card className="shadow-xl sm:shadow-2xl border-0 overflow-hidden">
          <div className="bg-gradient-to-r from-gray-50 via-white to-gray-50 p-4 sm:p-6">
            <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
              <div className="p-2 sm:p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl sm:rounded-2xl shadow-lg">
                <Filter className="h-4 w-4 sm:h-6 sm:w-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-800">Report Filters</h3>
                <p className="text-sm sm:text-base text-gray-600 hidden sm:block">Customize your data analysis</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
              <div className="relative">
                <Select value={reportType} onValueChange={(value) => setReportType(value as ReportType)}>
                  <SelectTrigger className="h-12 sm:h-14 border-2 border-gray-200 hover:border-blue-300 transition-all duration-300 rounded-xl sm:rounded-2xl bg-white shadow-lg hover:shadow-xl">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <FileText className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 flex-shrink-0" />
                      <SelectValue />
                    </div>
                  </SelectTrigger>
                  <SelectContent className="rounded-xl sm:rounded-2xl border-0 shadow-2xl">
                    <SelectItem value="sales" className="rounded-lg sm:rounded-xl">
                      📊 Sales Report
                    </SelectItem>
                    <SelectItem value="orders" className="rounded-lg sm:rounded-xl">
                      📋 Orders Report
                    </SelectItem>
                    <SelectItem value="customers" className="rounded-lg sm:rounded-xl">
                      👥 Customers Report
                    </SelectItem>
                    <SelectItem value="items" className="rounded-lg sm:rounded-xl">
                      🍽️ Menu Items Report
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="relative">
                <Select value={timeRange} onValueChange={(value) => setTimeRange(value as typeof timeRange)}>
                  <SelectTrigger className="h-12 sm:h-14 border-2 border-gray-200 hover:border-blue-300 transition-all duration-300 rounded-xl sm:rounded-2xl bg-white shadow-lg hover:shadow-xl">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <Calendar className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 flex-shrink-0" />
                      <SelectValue />
                    </div>
                  </SelectTrigger>
                  <SelectContent className="rounded-xl sm:rounded-2xl border-0 shadow-2xl">
                    <SelectItem value="today" className="rounded-lg sm:rounded-xl">
                      📅 Today
                    </SelectItem>
                    <SelectItem value="week" className="rounded-lg sm:rounded-xl">
                      📅 This Week
                    </SelectItem>
                    <SelectItem value="month" className="rounded-lg sm:rounded-xl">
                      📅 This Month
                    </SelectItem>
                    <SelectItem value="all" className="rounded-lg sm:rounded-xl">
                      📅 All Time
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="relative sm:col-span-2 lg:col-span-1">
                <div className="relative">
                  <Search className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-blue-600 h-4 w-4 sm:h-5 sm:w-5 z-10" />
                  <Input
                    placeholder="Search reports..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="h-12 sm:h-14 pl-10 sm:pl-12 pr-4 border-2 border-gray-200 hover:border-blue-300 focus:border-blue-500 transition-all duration-300 rounded-xl sm:rounded-2xl bg-white shadow-lg hover:shadow-xl text-sm sm:text-lg"
                  />
                  {!searchQuery && (
                    <div className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 flex items-center gap-1 text-gray-400 pointer-events-none">
                      <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-blue-400 animate-pulse" />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Enhanced Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          {Object.entries(reportData.summary).map(([key, value], index) => {
            const gradients = [
              "from-blue-500 via-blue-600 to-indigo-600",
              "from-green-500 via-emerald-600 to-teal-600",
              "from-purple-500 via-violet-600 to-indigo-600",
              "from-orange-500 via-red-600 to-pink-600",
            ]
            const icons = [DollarSign, TrendingUp, Target, Star]
            const IconComponent = icons[index % icons.length]

            return (
              <Card
                key={key}
                className="group relative overflow-hidden border-0 shadow-xl hover:shadow-2xl sm:hover:shadow-3xl transition-all duration-500 hover:scale-[1.02] sm:hover:scale-105"
              >
                <div
                  className={`bg-gradient-to-br ${gradients[index % gradients.length]} p-4 sm:p-6 relative overflow-hidden`}
                >
                  <div className="absolute top-0 right-0 w-20 h-20 sm:w-32 sm:h-32 bg-white/10 rounded-full -translate-y-10 translate-x-10 sm:-translate-y-16 sm:translate-x-16"></div>
                  <div className="absolute bottom-0 left-0 w-12 h-12 sm:w-20 sm:h-20 bg-white/5 rounded-full translate-y-6 -translate-x-6 sm:translate-y-10 sm:-translate-x-10"></div>

                  <div className="relative flex items-center justify-between">
                    <div className="text-white flex-1 min-w-0">
                      <p className="text-xs sm:text-sm font-medium opacity-90 capitalize mb-1 sm:mb-2 truncate">
                        {key.replace(/([A-Z])/g, " $1").trim()}
                      </p>
                      <p className="text-xl sm:text-2xl lg:text-3xl font-bold mb-1 truncate">
                        {typeof value === "number" &&
                        (key.includes("revenue") || key.includes("spent") || key.includes("amount"))
                          ? `PKR ${(value / 100).toFixed(2)}`
                          : typeof value === "number" && key.includes("average")
                            ? value.toFixed(1)
                            : value}
                      </p>
                      <div className="flex items-center gap-1 text-white/80">
                        <TrendingUp className="w-2 h-2 sm:w-3 sm:h-3 flex-shrink-0" />
                        <span className="text-xs truncate">Growth trend</span>
                      </div>
                    </div>
                    <div className="relative flex-shrink-0 ml-2">
                      <div className="p-3 sm:p-4 bg-white/20 backdrop-blur-sm rounded-xl sm:rounded-2xl group-hover:scale-110 transition-transform duration-300">
                        <IconComponent className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                      </div>
                      <div className="absolute inset-0 bg-white/10 rounded-xl sm:rounded-2xl animate-ping opacity-0 group-hover:opacity-100"></div>
                    </div>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        {/* Enhanced Chart Visualization */}
        <Card className="shadow-xl sm:shadow-2xl border-0 overflow-hidden">
          <div className="bg-gradient-to-r from-gray-50 via-white to-gray-50 p-2 sm:p-6">
            <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
              {reportType === "orders" ? (
                <div className="p-2 sm:p-3 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl sm:rounded-2xl shadow-lg">
                  <PieChart className="h-4 w-4 sm:h-6 sm:w-6 text-white" />
                </div>
              ) : (
                <div className="p-2 sm:p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl sm:rounded-2xl shadow-lg">
                  <BarChart3 className="h-4 w-4 sm:h-6 sm:w-6 text-white" />
                </div>
              )}
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-800">{reportData.title} - Visual Analytics</h3>
                <p className="text-sm sm:text-base text-gray-600 hidden sm:block">Interactive data visualization</p>
              </div>
            </div>
          </div>
          <div className="p-4 sm:p-6 lg:p-8 bg-gradient-to-br from-white to-gray-50">{renderChart()}</div>
        </Card>

        {/* Enhanced Data Table */}
        <Card className="shadow-xl sm:shadow-2xl border-0 overflow-hidden">
          <div className="bg-gradient-to-r from-gray-50 via-white to-gray-50 p-4 sm:p-6">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="p-2 sm:p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl sm:rounded-2xl shadow-lg">
                <FileText className="h-4 w-4 sm:h-6 sm:w-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-800">{reportData.title} - Detailed Data</h3>
                <p className="text-sm sm:text-base text-gray-600 hidden sm:block">Complete data breakdown</p>
              </div>
            </div>
          </div>
          <div className="overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gradient-to-r from-gray-50 to-gray-100 border-b-2 border-gray-200">
                    {reportData.data.length > 0 &&
                      Object.keys(reportData.data[0]).map((header) => (
                        <TableHead
                          key={header}
                          className="capitalize font-bold text-gray-700 py-3 sm:py-4 px-3 sm:px-6 text-xs sm:text-sm whitespace-nowrap"
                        >
                          {header.replace(/([A-Z])/g, " $1").trim()}
                        </TableHead>
                      ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {reportData.data.map((row: any, index) => (
                    <TableRow
                      key={index}
                      className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-b border-gray-100"
                    >
                      {Object.entries(row).map(([key, value]) => (
                        <TableCell key={key} className="py-3 sm:py-4 px-3 sm:px-6">
                          {key === "status" ? (
                            <Badge
                              variant="outline"
                              className="capitalize font-medium px-2 sm:px-3 py-1 rounded-full border-2 text-xs sm:text-sm"
                            >
                              {String(value)
                                .replace(/([A-Z])/g, " $1")
                                .trim()}
                            </Badge>
                          ) : key.includes("amount") || key.includes("revenue") || key.includes("spent") ? (
                            <span className="font-bold text-green-600 text-sm sm:text-lg">
                              PKR {(Number(value) / 100).toFixed(2)}
                            </span>
                          ) : key.includes("avgPrice") ? (
                            <span className="font-bold text-blue-600 text-sm sm:text-lg">
                              PKR {(Number(value) / 100).toFixed(2)}
                            </span>
                          ) : (
                            <span className="text-gray-800 font-medium text-xs sm:text-base">{String(value)}</span>
                          )}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {reportData.data.length === 0 && (
              <div className="text-center py-12 sm:py-16 bg-gradient-to-br from-gray-50 to-gray-100">
                <div className="relative inline-block">
                  <FileText className="h-12 w-12 sm:h-16 sm:w-16 mx-auto mb-4 text-gray-400" />
                  <Sparkles className="absolute -top-2 -right-2 h-4 w-4 sm:h-6 sm:w-6 text-purple-400 animate-bounce" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">
                  No data available for the selected filters
                </h3>
                <p className="text-sm sm:text-base text-gray-600 max-w-md mx-auto px-4">
                  Try adjusting your filters or check back when you have more data to analyze
                </p>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}

export default ReportsPage
