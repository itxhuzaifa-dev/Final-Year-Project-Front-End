import { useGetMyOrders } from "@/api/OrderApi"
import OrderStatusDetail from "@/components/OrderStatusDetail"
import OrderStatusHeader from "@/components/OrderStatusHeader"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Package, ShoppingBag } from "lucide-react"

const OrderStatusPage = () => {
  let { orders, isLoading } = useGetMyOrders()
  orders = orders?.reverse()
  

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
            <p className="text-gray-600 font-medium">Loading your orders...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!orders || orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center p-8">
        <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-full p-6 mb-6">
          <ShoppingBag className="h-12 w-12 text-orange-500" />
        </div>
        <h3 className="text-2xl font-semibold text-gray-900 mb-2">No orders yet</h3>
        <p className="text-gray-600 max-w-md">
          When you place your first order, it will appear here so you can track its progress.
        </p>
      </div>
    )
  }
 

  return (
    <div className="space-y-8 p- bg-gradient-to-br from-gray-50 to-white min-h-screen">
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-lg p-2">
          <Package className="h-6 w-6 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Your Orders</h1>
      </div>

      {orders.map((order) => (
        <div
          key={order._id}
          className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
        >
          <div className="bg-gradient-to-r from-orange-500 to-red-500 h-1"></div>
          <div className="p-4 sm:p-6 lg:p-8">
            <OrderStatusHeader order={order} />
            <div className="grid gap-8 md:grid-cols-2 mt-8">
              <OrderStatusDetail order={order} />
              <AspectRatio ratio={16 / 10}>
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={order.restaurant.imageUrl || "/placeholder.svg"}
                    className="object-cover h-full w-full transition-transform duration-300 hover:scale-105"
                    alt={`${order.restaurant.restaurantName} restaurant`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
              </AspectRatio>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default OrderStatusPage
