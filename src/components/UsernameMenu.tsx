"use client"

import { CircleUserRound, Store, User, LogOut } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu"
import { useAuth0 } from "@auth0/auth0-react"
import { Link } from "react-router-dom"
import { Separator } from "./ui/separator"
import { Button } from "./ui/button"

const UsernameMenu = () => {
  const { user, logout } = useAuth0()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-2 px-4 py-2 font-semibold text-gray-700 hover:text-orange-500 hover:bg-orange-50 rounded-xl transition-all duration-200 border border-transparent hover:border-orange-200">
        <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center">
          <CircleUserRound className="h-5 w-5 text-white" />
        </div>
        <span className="hidden sm:block">{user?.email}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-64 p-2 shadow-xl border-0 bg-white rounded-2xl">
        <div className="p-3 mb-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center">
              <CircleUserRound className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">Restaurant Owner</p>
              <p className="text-sm text-gray-500">{user?.email}</p>
            </div>
          </div>
        </div>

        <Separator className="my-2" />

        <DropdownMenuItem className="p-0 focus:bg-transparent">
          <Link
            to="/manage-restaurant"
            className="flex items-center gap-3 w-full p-3 font-semibold text-gray-700 hover:text-orange-500 hover:bg-gradient-to-r hover:from-orange-50 hover:to-red-50 rounded-xl transition-all duration-200"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-red-500 rounded-lg flex items-center justify-center">
              <Store className="h-4 w-4 text-white" />
            </div>
            Manage Restaurant
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem className="p-0 focus:bg-transparent">
          <Link
            to="/user-profile"
            className="flex items-center gap-3 w-full p-3 font-semibold text-gray-700 hover:text-orange-500 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 rounded-xl transition-all duration-200"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-lg flex items-center justify-center">
              <User className="h-4 w-4 text-white" />
            </div>
            User Profile
          </Link>
        </DropdownMenuItem>

        <Separator className="my-2" />

        <DropdownMenuItem className="p-0 focus:bg-transparent">
          <Button
            onClick={() => logout()}
            className="flex items-center gap-3 w-full p-3 font-semibold bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white rounded-xl transition-all duration-200 shadow-lg"
          >
            <div className="w-8 h-8 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
              <LogOut className="h-4 w-4 text-white" />
            </div>
            Log Out
          </Button>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default UsernameMenu
