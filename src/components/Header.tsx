"use client"
import { Link } from "react-router-dom"
import { useState, useEffect } from "react"
import MobileNav from "./MobileNav"
import MainNav from "./MainNav"
import { Store, Sparkles, Menu, X } from 'lucide-react'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleNavigateHome = () => {
    console.log("Navigating to home...")
    setIsMobileMenuOpen(false)
  }

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? "bg-white/95 backdrop-blur-lg border-b border-orange-200 shadow-lg" 
            : "bg-white/80 backdrop-blur-sm border-b border-orange-100 shadow-md"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            {/* Enhanced Logo - Mobile Optimized */}
            <Link 
              to='/'
              onClick={handleNavigateHome}
              className="flex items-center gap-2 sm:gap-3 group transition-all duration-300 hover:scale-105 flex-shrink-0"
            >
              <div className="relative">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-orange-400 via-red-500 to-pink-500 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-md sm:shadow-lg group-hover:shadow-xl sm:group-hover:shadow-2xl transition-all duration-300 group-hover:rotate-3 group-hover:scale-110">
                  <Store className="h-5 w-5 sm:h-7 sm:w-7 text-white group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="absolute -top-0.5 -right-0.5 sm:-top-1 sm:-right-1 w-3 h-3 sm:w-4 sm:h-4 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full flex items-center justify-center group-hover:animate-pulse">
                  <Sparkles className="h-1.5 w-1.5 sm:h-2 sm:w-2 text-white group-hover:rotate-180 transition-transform duration-500" />
                </div>
                {/* Animated Ring */}
                <div className="absolute inset-0 rounded-xl sm:rounded-2xl border-2 border-transparent group-hover:border-orange-300 group-hover:animate-ping opacity-0 group-hover:opacity-75 transition-all duration-300"></div>
              </div>
              <div className="flex flex-col items-start">
                <span className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 bg-clip-text text-transparent group-hover:from-orange-400 group-hover:via-red-400 group-hover:to-pink-400 transition-all duration-300 group-hover:scale-105">
                  FoodSphere
                </span>
                <div className="h-0.5 w-0 bg-gradient-to-r from-orange-500 to-pink-500 group-hover:w-full transition-all duration-500 ease-out"></div>
              </div>
            </Link>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={toggleMobileMenu}
                className="relative p-2 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                aria-label="Toggle mobile menu"
              >
                <div className="w-6 h-6 flex items-center justify-center">
                  {isMobileMenuOpen ? (
                    <X className="w-5 h-5 transition-transform duration-300 rotate-90" />
                  ) : (
                    <Menu className="w-5 h-5 transition-transform duration-300" />
                  )}
                </div>
              </button>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <MainNav />
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-lg border-b border-orange-200 shadow-xl">
            <div className="px-4 py-6 space-y-4">
              <MobileNav onClose={() => setIsMobileMenuOpen(false)} />
            </div>
          </div>
        )}
      </header>

      {/* Spacer to prevent content from hiding behind fixed header */}
      <div className="h-16 sm:h-20"></div>
    </>
  )
}

export default Header
