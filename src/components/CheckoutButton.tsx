"use client"

import { useAuth0 } from "@auth0/auth0-react"
import { useLocation } from "react-router-dom"
import { Button } from "./ui/button"
import LoadingButton from "./LoadingButton"
import { Dialog, DialogContent, DialogTrigger } from "./ui/dialog"
import UserProfileForm, { type UserFormData } from "@/forms/user-profile-form/UserProfileForm"
import { useGetMyUser } from "@/api/MyUserApi"
import { CreditCard, LogIn, Sparkles, Lock, ShoppingBag } from "lucide-react"

type Props = {
  onCheckout: (userFormData: UserFormData) => void
  disabled: boolean
  isLoading: boolean
}

const CheckoutButton = ({ onCheckout, disabled, isLoading }: Props) => {
  const { isAuthenticated, isLoading: isAuthLoading, loginWithRedirect } = useAuth0()
  const { pathname } = useLocation()
  const { currentUser, isLoading: isGetUserLoading } = useGetMyUser()

  const onLogin = async () => {
    await loginWithRedirect({
      appState: {
        returnTo: pathname,
      },
    })
  }

  if (!isAuthenticated) {
    return (
      <Button
        onClick={onLogin}
        className="w-full bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 hover:from-orange-600 hover:via-orange-700 hover:to-orange-800 text-white font-bold py-4 shadow-2xl hover:shadow-orange-500/50 transition-all duration-300 rounded-xl text-lg relative overflow-hidden group"
        size="lg"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <LogIn className="w-6 h-6 mr-3 relative z-10" />
        <span className="relative z-10">Sign In for Premium Experience</span>
        <Sparkles className="w-5 h-5 ml-3 relative z-10" />
      </Button>
    )
  }

  if (isAuthLoading || !currentUser || isLoading) {
    return <LoadingButton />
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          disabled={disabled}
          className={`w-full font-bold py-4 shadow-2xl transition-all duration-300 rounded-xl text-lg relative overflow-hidden group ${
            disabled
              ? "bg-gradient-to-r from-gray-400 to-gray-500 text-gray-200 cursor-not-allowed"
              : "bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 hover:from-orange-600 hover:via-orange-700 hover:to-orange-800 text-white hover:shadow-orange-500/50"
          }`}
          size="lg"
        >
          {!disabled && (
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          )}

          {disabled ? (
            <>
              <ShoppingBag className="w-6 h-6 mr-3" />
              Add Premium Items to Continue
            </>
          ) : (
            <>
              <Lock className="w-6 h-6 mr-3 relative z-10" />
              <span className="relative z-10">Secure Premium Checkout</span>
              <CreditCard className="w-6 h-6 ml-3 relative z-10" />
            </>
          )}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-[425px] md:min-w-[700px] bg-white border border-orange-200 text-gray-900">
        <UserProfileForm
          currentUser={currentUser}
          onSave={onCheckout}
          isLoading={isGetUserLoading}
          title="Confirm Premium Delivery Details"
          buttonText="Complete Secure Payment"
        />
      </DialogContent>
    </Dialog>
  )
}

export default CheckoutButton
