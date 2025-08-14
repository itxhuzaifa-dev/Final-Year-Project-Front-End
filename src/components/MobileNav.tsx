"use client"

import { useAuth0 } from "@auth0/auth0-react"
import { Button } from "./ui/button"
import UsernameMenu from "./UsernameMenu"
import { Link } from "react-router-dom"
import { ShoppingBag, Sparkles } from "lucide-react"

const MainNav = () => {
  const { loginWithRedirect, isAuthenticated } = useAuth0()

  return (
    <span className="flex space-x-4 items-center">
      {isAuthenticated ? (
        <>
          <Link
            to="/order-status"
            className="flex items-center gap-2 font-semibold text-gray-700 hover:text-orange-500 hover:bg-orange-50 px-4 py-2 rounded-xl transition-all duration-200 border border-transparent hover:border-orange-200"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-red-500 rounded-lg flex items-center justify-center">
              <ShoppingBag className="h-4 w-4 text-white" />
            </div>
            Order Status
          </Link>
          <UsernameMenu />
        </>
      ) : (
        <Button
          variant="ghost"
          className="font-bold bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600 rounded-xl px-6 py-2 transition-all duration-200 shadow-lg hover:shadow-xl"
          onClick={async () => await loginWithRedirect()}
        >
          <Sparkles className="h-4 w-4 mr-2" />
          Log In
        </Button>
      )}
    </span>
  )
}

export default MainNav
