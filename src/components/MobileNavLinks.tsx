"use client"

import { Link } from "react-router-dom"
import { Button } from "./ui/button"
import { useAuth0 } from "@auth0/auth0-react"
import { ShoppingBag, Store, User, LogOut } from "lucide-react"

const MobileNavLinks = () => {
  const { logout } = useAuth0()

  return (
    <div className="flex flex-col gap-4">
      <Link
        to="/order-status"
        className="flex items-center gap-4 p-4 font-semibold text-gray-700 hover:text-orange-500 hover:bg-gradient-to-r hover:from-orange-50 hover:to-red-50 rounded-xl transition-all duration-200 border border-transparent hover:border-orange-200"
      >
        <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-xl flex items-center justify-center">
          <ShoppingBag className="h-6 w-6 text-white" />
        </div>
        <div className="text-left">
          <div className="font-bold text-gray-900">Order Status</div>
          <div className="text-sm text-gray-500">Track your orders</div>
        </div>
      </Link>

      <Link
        to="/manage-restaurant"
        className="flex items-center gap-4 p-4 font-semibold text-gray-700 hover:text-orange-500 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 rounded-xl transition-all duration-200 border border-transparent hover:border-blue-200"
      >
        <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-xl flex items-center justify-center">
          <Store className="h-6 w-6 text-white" />
        </div>
        <div className="text-left">
          <div className="font-bold text-gray-900">My Restaurant</div>
          <div className="text-sm text-gray-500">Manage your restaurant</div>
        </div>
      </Link>

      <Link
        to="/user-profile"
        className="flex items-center gap-4 p-4 font-semibold text-gray-700 hover:text-orange-500 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 rounded-xl transition-all duration-200 border border-transparent hover:border-purple-200"
      >
        <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl flex items-center justify-center">
          <User className="h-6 w-6 text-white" />
        </div>
        <div className="text-left">
          <div className="font-bold text-gray-900">User Profile</div>
          <div className="text-sm text-gray-500">Account settings</div>
        </div>
      </Link>

      <Button
        onClick={() => logout()}
        className="flex items-center gap-4 p-4 mt-4 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 rounded-xl transition-all duration-200 shadow-lg"
      >
        <div className="w-12 h-12 bg-white bg-opacity-20 rounded-xl flex items-center justify-center">
          <LogOut className="h-6 w-6 text-white" />
        </div>
        <span className="font-bold text-white">Log Out</span>
      </Button>
    </div>
  )
}

export default MobileNavLinks
