"use client"

import React from "react"

import {
  useCreateMyRestaurant,
  useGetMyRestaurant,
  useGetMyRestaurantOrders,
  useUpdateMyRestaurant,
} from "@/api/MyRestaurantApi"
import OrderItemCard from "@/components/OrderItemCard"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import ManageRestaurantForm from "@/forms/manage-restaurant-form/ManageRestaurantForm"
import AnalyticsPage from "@/components/analytics-page"
import ReportsPage from "@/components/reports-page"
import OrdersTable from "@/components/orders-table"
import { useState, useMemo, useCallback } from "react"
import {
  Search,
  Filter,
  X,
  Grid,
  List,
  ShoppingBag,
  BarChart3,
  FileText,
  Settings,
  DollarSign,
  Clock,
  Bell,
  Star,
  Activity,
} from "lucide-react"
import type { OrderStatus } from "@/types"

const ManageRestaurantPage = () => {
  const { createRestaurant, isLoading: isCreateLoading } = useCreateMyRestaurant()
  const { restaurant } = useGetMyRestaurant()
  const { updateRestaurant, isLoading: isUpdateLoading } = useUpdateMyRestaurant()
  const { orders, isLoading: ordersLoading } = useGetMyRestaurantOrders()

  // Ensure orders is always an array
  const safeOrders = orders || []

  // Filter states
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "all">("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [dateFilter, setDateFilter] = useState<"today" | "week" | "month" | "all">("all")
  const [viewMode, setViewMode] = useState<"table" | "cards">("table")

  // Local orders state for real-time updates
  const [localOrders, setLocalOrders] = useState(safeOrders)

  // Update local orders when API data changes
  React.useEffect(() => {
    setLocalOrders(safeOrders)
  }, [safeOrders])

  const isEditing = !!restaurant

  // Callback for handling status updates from child components
  const handleOrderStatusUpdate = useCallback((orderId: string, newStatus: OrderStatus) => {
    setLocalOrders((prevOrders) =>
      prevOrders.map((order) => (order._id === orderId ? { ...order, status: newStatus } : order)),
    )
  }, [])

  // Filter orders based on status, search, and date
  const filteredOrders = useMemo(() => {
    if (!localOrders) return []

    return localOrders.filter((order) => {
      // Status filter
      if (statusFilter !== "all" && order.status !== statusFilter) {
        return false
      }

      // Search filter
      if (searchQuery) {
        const searchLower = searchQuery.toLowerCase()
        const matchesSearch =
          order.deliveryDetails.name.toLowerCase().includes(searchLower) ||
          order._id?.toLowerCase().includes(searchLower) ||
          order.deliveryDetails.city.toLowerCase().includes(searchLower)

        if (!matchesSearch) return false
      }

      // Date filter
      if (dateFilter !== "all") {
        const orderDate = new Date(order.createdAt)
        const now = new Date()

        switch (dateFilter) {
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
      }

      return true
    })
  }, [localOrders, statusFilter, searchQuery, dateFilter])

  const clearFilters = () => {
    setStatusFilter("all")
    setSearchQuery("")
    setDateFilter("all")
  }

  const hasActiveFilters = statusFilter !== "all" || searchQuery !== "" || dateFilter !== "all"

  // Calculate quick stats
  const quickStats = useMemo(() => {
    const totalRevenue = localOrders?.reduce((sum, order) => sum + order.totalAmount, 0) || 0
    const totalOrders = localOrders?.length || 0
    const pendingOrders =
      localOrders?.filter((order) => order.status === "placed" || order.status === "awaitingConfirmation").length || 0
    const completedOrders = localOrders?.filter((order) => order.status === "delivered").length || 0

    return {
      totalRevenue,
      totalOrders,
      pendingOrders,
      completedOrders,
    }
  }, [localOrders])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Dashboard Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-3 sm:py-4">
          <div className="flex flex-col gap-3 sm:gap-4">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 sm:gap-4">
              <div className="flex-1 min-w-0">
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 truncate">
                  Restaurant Dashboard
                </h1>
                <p className="text-sm sm:text-base text-gray-600 mt-1">
                  Welcome back! Here's what's happening with{" "}
                  <span className="font-medium">{restaurant?.restaurantName || "your restaurant"}</span> today.
                </p>
              </div>
              <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2 bg-transparent text-xs sm:text-sm"
                >
                  <Bell className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span className="hidden sm:inline">Notifications</span>
                </Button>
                <Badge
                  variant="secondary"
                  className={`text-xs ${restaurant ? "bg-green-100 text-green-800" : "bg-orange-100 text-orange-800"}`}
                >
                  {restaurant ? "Live" : "Setup Required"}
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats Bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-3 sm:py-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
            <div className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 bg-green-50 rounded-lg border border-green-100">
              <div className="bg-green-500 rounded-lg p-1.5 sm:p-2 flex-shrink-0">
                <DollarSign className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-green-600 uppercase tracking-wide truncate">Total Revenue</p>
                <p className="text-sm sm:text-base lg:text-lg font-bold text-green-900 truncate">
                  PKR {(quickStats.totalRevenue / 100).toFixed(2)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 bg-blue-50 rounded-lg border border-blue-100">
              <div className="bg-blue-500 rounded-lg p-1.5 sm:p-2 flex-shrink-0">
                <ShoppingBag className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-blue-600 uppercase tracking-wide truncate">Total Orders</p>
                <p className="text-sm sm:text-base lg:text-lg font-bold text-blue-900">{quickStats.totalOrders}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 bg-orange-50 rounded-lg border border-orange-100">
              <div className="bg-orange-500 rounded-lg p-1.5 sm:p-2 flex-shrink-0">
                <Clock className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-orange-600 uppercase tracking-wide truncate">Pending Orders</p>
                <p className="text-sm sm:text-base lg:text-lg font-bold text-orange-900">{quickStats.pendingOrders}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 bg-purple-50 rounded-lg border border-purple-100">
              <div className="bg-purple-500 rounded-lg p-1.5 sm:p-2 flex-shrink-0">
                <Star className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-purple-600 uppercase tracking-wide truncate">Completed</p>
                <p className="text-sm sm:text-base lg:text-lg font-bold text-purple-900">
                  {quickStats.completedOrders}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Dashboard Content */}
      <div className="max-w-7xl mx-auto p-2 sm:p-3 lg:p-4">
        <Tabs defaultValue="orders" className="w-full">
          {/* Enhanced Tab Navigation */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-4 sm:mb-6 lg:mb-8 overflow-hidden">
            {/* Mobile Tab Navigation */}
            <div className="block sm:hidden">
              <TabsList className="grid w-full grid-cols-2 bg-gray-50 p-1 h-auto">
                <TabsTrigger
                  value="orders"
                  className="flex items-center gap-1 py-2 px-2 data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-lg m-0.5 transition-all duration-200 text-xs"
                >
                  <ShoppingBag className="h-3 w-3" />
                  <span className="font-medium">Orders</span>
                  {quickStats.pendingOrders > 0 && (
                    <Badge variant="destructive" className="ml-1 h-4 w-4 p-0 text-xs">
                      {quickStats.pendingOrders}
                    </Badge>
                  )}
                </TabsTrigger>
                <TabsTrigger
                  value="manage-restaurant"
                  className="flex items-center gap-1 py-2 px-2 data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-lg m-0.5 transition-all duration-200 text-xs"
                >
                  <Settings className="h-3 w-3" />
                  <span className="font-medium">Settings</span>
                  {!restaurant && (
                    <Badge variant="outline" className="ml-1 text-xs border-orange-300 text-orange-600 h-4 px-1">
                      !
                    </Badge>
                  )}
                </TabsTrigger>
              </TabsList>

              {/* Secondary tabs for mobile */}
              <div className="border-t border-gray-200 bg-gray-50">
                <TabsList className="grid w-full grid-cols-2 bg-transparent p-1 h-auto">
                  <TabsTrigger
                    value="analytics"
                    className="flex items-center gap-1 py-2 px-2 data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-lg m-0.5 transition-all duration-200 text-xs"
                  >
                    <BarChart3 className="h-3 w-3" />
                    <span className="font-medium">Analytics</span>
                  </TabsTrigger>
                  <TabsTrigger
                    value="reports"
                    className="flex items-center gap-1 py-2 px-2 data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-lg m-0.5 transition-all duration-200 text-xs"
                  >
                    <FileText className="h-3 w-3" />
                    <span className="font-medium">Reports</span>
                  </TabsTrigger>
                </TabsList>
              </div>
            </div>

            {/* Desktop Tab Navigation */}
            <div className="hidden sm:block">
              <TabsList className="grid w-full grid-cols-4 bg-gray-50 p-1 h-auto">
                <TabsTrigger
                  value="orders"
                  className="flex items-center gap-2 py-3 px-4 data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-lg m-1 transition-all duration-200"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span className="font-medium">Orders</span>
                  {quickStats.pendingOrders > 0 && (
                    <Badge variant="destructive" className="ml-1 h-5 w-5 p-0 text-xs">
                      {quickStats.pendingOrders}
                    </Badge>
                  )}
                </TabsTrigger>
                <TabsTrigger
                  value="analytics"
                  className="flex items-center gap-2 py-3 px-4 data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-lg m-1 transition-all duration-200"
                >
                  <BarChart3 className="h-4 w-4" />
                  <span className="font-medium">Analytics</span>
                </TabsTrigger>
                <TabsTrigger
                  value="reports"
                  className="flex items-center gap-2 py-3 px-4 data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-lg m-1 transition-all duration-200"
                >
                  <FileText className="h-4 w-4" />
                  <span className="font-medium">Reports</span>
                </TabsTrigger>
                <TabsTrigger
                  value="manage-restaurant"
                  className="flex items-center gap-2 py-3 px-4 data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-lg m-1 transition-all duration-200"
                >
                  <Settings className="h-4 w-4" />
                  <span className="font-medium">Manage Restaurant</span>
                  {!restaurant && (
                    <Badge variant="outline" className="ml-1 text-xs border-orange-300 text-orange-600">
                      Setup
                    </Badge>
                  )}
                </TabsTrigger>
              </TabsList>
            </div>
          </div>

          <TabsContent value="orders" className="space-y-4 sm:space-y-6 mt-0">
            {/* Enhanced Orders Header */}
            <Card className="border-0 shadow-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white">
              <CardHeader className="p-4 sm:p-6">
                <div className="flex flex-col gap-3 sm:gap-4">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <CardTitle className="text-lg sm:text-xl lg:text-2xl font-bold mb-2">
                        {filteredOrders.length} {filteredOrders.length === 1 ? "order" : "orders"}
                        {hasActiveFilters && (
                          <span className="block sm:inline text-sm font-normal text-blue-100 sm:ml-2 mt-1 sm:mt-0">
                            (filtered from {localOrders?.length || 0} total)
                          </span>
                        )}
                      </CardTitle>
                      <p className="text-sm sm:text-base text-blue-100">
                        Manage and track your restaurant orders in real-time
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
                      {/* View Toggle */}
                      <div className="flex items-center bg-white bg-opacity-20 rounded-lg p-1">
                        <Button
                          variant={viewMode === "table" ? "default" : "ghost"}
                          size="sm"
                          onClick={() => setViewMode("table")}
                          className="flex items-center gap-1 sm:gap-2 text-white hover:bg-white hover:bg-opacity-20 text-xs sm:text-sm px-2 sm:px-3"
                        >
                          <List className="h-3 w-3 sm:h-4 sm:w-4" />
                          <span className="hidden sm:inline">Table</span>
                        </Button>
                        <Button
                          variant={viewMode === "cards" ? "default" : "ghost"}
                          size="sm"
                          onClick={() => setViewMode("cards")}
                          className="flex items-center gap-1 sm:gap-2 text-white hover:bg-white hover:bg-opacity-20 text-xs sm:text-sm px-2 sm:px-3"
                        >
                          <Grid className="h-3 w-3 sm:h-4 sm:w-4" />
                          <span className="hidden sm:inline">Cards</span>
                        </Button>
                      </div>

                      {hasActiveFilters && (
                        <Button
                          variant="outline"
                          onClick={clearFilters}
                          className="flex items-center gap-2 bg-white text-blue-600 border-white hover:bg-blue-50 text-xs sm:text-sm px-2 sm:px-3"
                        >
                          <X className="h-3 w-3 sm:h-4 sm:w-4" />
                          Clear Filters
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </CardHeader>
            </Card>

            {/* Enhanced Filters */}
            <Card className="border-0 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-gray-50 to-gray-100 p-4 sm:p-6">
                <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                  <Filter className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600" />
                  Order Filters
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 sm:p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                  {/* Search */}
                  <div className="relative sm:col-span-2 lg:col-span-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search orders..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 border-2 border-gray-200 hover:border-blue-300 focus:border-blue-500 transition-colors text-sm sm:text-base"
                    />
                  </div>

                  {/* Status Filter */}
                  <Select value={statusFilter} onValueChange={(value) => setStatusFilter(value as OrderStatus | "all")}>
                    <SelectTrigger className="border-2 border-gray-200 hover:border-blue-300 transition-colors">
                      <div className="flex items-center gap-2">
                        <Activity className="h-4 w-4 text-blue-600 flex-shrink-0" />
                        <SelectValue placeholder="Filter by status" />
                      </div>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">🔄 All Status</SelectItem>
                      <SelectItem value="placed">🆕 Placed</SelectItem>
                      <SelectItem value="awaitingConfirmation">⏳ Awaiting Confirmation</SelectItem>
                      <SelectItem value="inProgress">🔄 In Progress</SelectItem>
                      <SelectItem value="outForDelivery">🚚 Out for Delivery</SelectItem>
                      <SelectItem value="delivered">✅ Delivered</SelectItem>
                    </SelectContent>
                  </Select>

                  {/* Date Filter */}
                  <Select value={dateFilter} onValueChange={(value) => setDateFilter(value as typeof dateFilter)}>
                    <SelectTrigger className="border-2 border-gray-200 hover:border-blue-300 transition-colors">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-blue-600 flex-shrink-0" />
                        <SelectValue placeholder="Filter by date" />
                      </div>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">📅 All Time</SelectItem>
                      <SelectItem value="today">📅 Today</SelectItem>
                      <SelectItem value="week">📅 This Week</SelectItem>
                      <SelectItem value="month">📅 This Month</SelectItem>
                    </SelectContent>
                  </Select>

                  {/* Quick Filter for Pending Deliveries */}
                  <Button
                    variant={statusFilter === "outForDelivery" ? "default" : "outline"}
                    onClick={() => setStatusFilter(statusFilter === "outForDelivery" ? "all" : "outForDelivery")}
                    className="flex items-center gap-2 border-2 border-gray-200 hover:border-blue-300 transition-colors text-xs sm:text-sm"
                  >
                    🚚 <span className="hidden sm:inline">Delivery</span> Pending
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Orders Display */}
            {ordersLoading ? (
              <Card className="border-0 shadow-lg">
                <CardContent className="p-8 sm:p-12 text-center">
                  <div className="animate-spin rounded-full h-6 w-6 sm:h-8 sm:w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                  <p className="text-sm sm:text-base text-gray-600">Loading orders...</p>
                </CardContent>
              </Card>
            ) : filteredOrders.length === 0 ? (
              <Card className="border-0 shadow-lg">
                <CardContent className="p-8 sm:p-12 text-center">
                  <div className="text-4xl sm:text-6xl text-gray-400 mb-4">📦</div>
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">No orders found</h3>
                  <p className="text-sm sm:text-base text-gray-600">
                    {hasActiveFilters
                      ? "Try adjusting your filters to see more orders."
                      : "Orders will appear here when customers place them."}
                  </p>
                </CardContent>
              </Card>
            ) : viewMode === "table" ? (
              <OrdersTable orders={filteredOrders} />
            ) : (
              <div className="space-y-3 sm:space-y-4">
                {filteredOrders.map((order) => (
                  <OrderItemCard key={order._id} order={order} onStatusUpdate={handleOrderStatusUpdate} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="analytics" className="mt-0">
            <AnalyticsPage orders={localOrders} restaurant={restaurant} />
          </TabsContent>

          <TabsContent value="reports" className="mt-0">
            <ReportsPage orders={localOrders} restaurant={restaurant} />
          </TabsContent>

          <TabsContent value="manage-restaurant" className="mt-0">
            <Card className="border-0 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-gray-50 to-gray-100 p-4 sm:p-6">
                <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                  <Settings className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600" />
                  {isEditing ? "Update Restaurant Information" : "Setup Your Restaurant"}
                </CardTitle>
                <p className="text-sm sm:text-base text-gray-600 mt-2">
                  {isEditing
                    ? "Update your restaurant details, menu, and settings"
                    : "Complete your restaurant setup to start receiving orders"}
                </p>
              </CardHeader>
              <CardContent className="p-4 sm:p-6">
                <ManageRestaurantForm
                  restaurant={restaurant}
                  onSave={isEditing ? updateRestaurant : createRestaurant}
                  isLoading={isCreateLoading || isUpdateLoading}
                />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default ManageRestaurantPage
