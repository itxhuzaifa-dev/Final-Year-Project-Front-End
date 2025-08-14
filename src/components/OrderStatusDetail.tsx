import type { Order } from "@/types"
import { Separator } from "./ui/separator"
import { MapPin, ShoppingCart, CreditCard } from "lucide-react"

type Props = {
  order: Order
}

const OrderStatusDetail = ({ order }: Props) => {
  return (
    <div className="space-y-6">
      {/* Delivery Information */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
        <div className="flex items-start gap-3">
          <div className="bg-blue-500 rounded-lg p-2 mt-1">
            <MapPin className="h-4 w-4 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 mb-2">Delivering to</h3>
            <p className="font-medium text-gray-800">{order.deliveryDetails.name}</p>
            <p className="text-gray-600 text-sm">
              {order.deliveryDetails.addressLine1}, {order.deliveryDetails.city}
            </p>
          </div>
        </div>
      </div>

      {/* Order Items */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border border-green-100">
        <div className="flex items-start gap-3">
          <div className="bg-green-500 rounded-lg p-2 mt-1">
            <ShoppingCart className="h-4 w-4 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 mb-3">Your Order</h3>
            <ul className="space-y-2">
              {order.cartItems.map((item, index) => (
                <li key={index} className="flex justify-between items-center bg-white rounded-lg px-3 py-2 shadow-sm">
                  <span className="text-gray-800 font-medium">{item.name}</span>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-semibold">
                    x{item.quantity}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <Separator className="my-6" />

      {/* Total Amount */}
      <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-6 border border-orange-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-orange-500 rounded-lg p-2">
              <CreditCard className="h-4 w-4 text-white" />
            </div>
            <span className="font-semibold text-gray-900 text-lg">Total</span>
          </div>
          <span className="text-2xl font-bold text-orange-600">Rs. {(order.totalAmount / 100).toFixed(2)}</span>
        </div>
      </div>
    </div>
  )
}

export default OrderStatusDetail
