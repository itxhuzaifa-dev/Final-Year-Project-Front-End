"use client"

import { useAuth0 } from "@auth0/auth0-react"
import { Button } from "./ui/button"
import UsernameMenu from "./UsernameMenu"
import { Link } from "react-router-dom"
import { ShoppingBag, Sparkles, Zap } from "lucide-react"

const MainNav = () => {
  const { loginWithRedirect, isAuthenticated } = useAuth0()

  return (
    <span className="flex space-x-4 items-center">
      {isAuthenticated ? (
        <>
          {/* Enhanced Order Status Button */}
          <Link
            to="/order-status"
            className="relative group flex items-center gap-3 font-semibold text-gray-700 hover:text-white px-6 py-3 rounded-2xl transition-all duration-300 border border-transparent hover:border-orange-300 overflow-hidden"
          >
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-2xl"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500 via-red-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-2xl transform scale-110 group-hover:scale-100"></div>

            {/* Icon Container */}
            <div className="relative z-10 w-10 h-10 bg-gradient-to-br from-orange-400 to-red-500 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-2xl transition-all duration-300 group-hover:rotate-12 group-hover:scale-110">
              <ShoppingBag className="h-5 w-5 text-white group-hover:scale-110 transition-transform duration-300" />
              {/* Pulse Effect */}
              <div className="absolute inset-0 rounded-xl bg-white opacity-0 group-hover:opacity-20 group-hover:animate-ping"></div>
            </div>

            {/* Text with Animation */}
            <span className="relative z-10 group-hover:scale-105 transition-transform duration-300">Order Status</span>

            {/* Lightning Effect */}
            <Zap className="relative z-10 h-4 w-4 opacity-0 group-hover:opacity-100 text-yellow-300 group-hover:animate-bounce transition-all duration-300" />

            {/* Shine Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-30 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>
          </Link>

          <UsernameMenu />
        </>
      ) : (
        <Button
          variant="ghost"
          className="relative group font-bold text-white px-8 py-3 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-2xl overflow-hidden"
          onClick={async () => await loginWithRedirect()}
        >
          {/* Animated Background */}
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 group-hover:from-orange-400 group-hover:to-red-400 transition-all duration-300"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>

          {/* Content */}
          <div className="relative z-10 flex items-center gap-2">
            <Sparkles className="h-4 w-4 group-hover:rotate-180 group-hover:scale-125 transition-all duration-500" />
            <span className="group-hover:scale-105 transition-transform duration-300">Log In</span>
          </div>

          {/* Shine Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-30 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>
        </Button>
      )}
    </span>
  )
}

export default MainNav
