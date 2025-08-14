"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import SearchBar from "@/components/SearchBar"
import ChatBot from "@/components/Chatbot"
import {
  Clock,
  Shield,
  Smartphone,
  MapPin,
  Star,
  Truck,
  Bell,
  Download,
  Play,
  Sparkles,
  Heart,
  Users,
  Award,
  Zap,
  Globe,
  ArrowRight,
  CheckCircle,
  Eye,
  MessageCircle,
} from "lucide-react"

const HomePage = () => {
  const navigate = useNavigate()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const handleSearchSubmit = (searchFormValues: SearchForm) => {
    navigate({
      pathname: `/search/${searchFormValues.searchQuery}`,
    })
  }

  const features = [
    {
      icon: <Eye className="w-5 h-5 sm:w-6 sm:h-6" />,
      title: "Live Kitchen",
      description: "Watch your food being prepared in real-time",
      color: "text-orange-500",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-200",
    },
    {
      icon: <Shield className="w-5 h-5 sm:w-6 sm:h-6" />,
      title: "Safe Delivery",
      description: "Contactless and hygienic delivery",
      color: "text-green-500",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
    },
    {
      icon: <Smartphone className="w-5 h-5 sm:w-6 sm:h-6" />,
      title: "Easy to Use",
      description: "Intuitive interface for seamless ordering",
      color: "text-blue-500",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
    },
    {
      icon: <MapPin className="w-5 h-5 sm:w-6 sm:h-6" />,
      title: "Real-time Tracking",
      description: "Track your order from kitchen to doorstep",
      color: "text-purple-500",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
    },
  ]

  const stats = [
    { icon: <Users className="w-4 h-4 sm:w-5 sm:h-5" />, number: "50K+", label: "Happy Customers" },
    { icon: <Award className="w-4 h-4 sm:w-5 sm:h-5" />, number: "4.9★", label: "App Rating" },
    { icon: <Zap className="w-4 h-4 sm:w-5 sm:h-5" />, number: "15min", label: "Avg Delivery" },
    { icon: <Globe className="w-4 h-4 sm:w-5 sm:h-5" />, number: "100+", label: "Cities" },
  ]

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
        {/* Mobile-First Hero Section */}
        <div className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-white to-red-50">
          {/* Background Elements */}
          <div className="absolute inset-0">
            <div className="absolute top-4 sm:top-10 left-4 sm:left-20 w-20 h-20 sm:w-40 sm:h-40 bg-orange-200/30 rounded-full blur-xl sm:blur-2xl"></div>
            <div className="absolute bottom-4 sm:bottom-20 right-4 sm:right-20 w-24 h-24 sm:w-60 sm:h-60 bg-red-200/20 rounded-full blur-xl sm:blur-3xl"></div>
          </div>

          {/* Header */}
          <div className="relative z-10 pt-4 sm:pt-8">
            <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 py-4">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg sm:rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-sm sm:text-base">🍔</span>
                </div>
                <span className="text-lg sm:text-xl font-bold text-orange-600">FoodSphere</span>
              </div>
              <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-3 py-2 rounded-full border border-orange-100">
                <MessageCircle className="w-4 h-4 text-orange-500" />
                <span className="text-sm font-medium text-gray-700 hidden sm:inline">Order Status</span>
              </div>
            </div>
          </div>

          {/* Hero Content */}
          <div className="relative z-10 px-4 sm:px-6 lg:px-8 pb-8 sm:pb-16">
            <div
              className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            >
              {/* Food Image Section */}
              <div className="relative mb-8 sm:mb-12">
                <div className="bg-gradient-to-r from-orange-400 to-red-500 rounded-2xl sm:rounded-3xl p-6 sm:p-8 mx-auto max-w-sm sm:max-w-md">
                  <div className="text-center">
                    <div className="text-6xl sm:text-8xl mb-4">🍔🍟</div>
                    <div className="text-white/90 text-sm sm:text-base font-medium">Fresh & Delicious</div>
                  </div>
                </div>
              </div>

              {/* Coming Soon Badge */}
              <div className="flex justify-center mb-6 sm:mb-8">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full text-sm sm:text-base font-semibold shadow-lg">
                  <Bell className="w-4 h-4" />
                  App Launching Soon!
                </div>
              </div>

              {/* Main Content */}
              <div className="text-center mb-8 sm:mb-12">
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-gray-900 mb-4 sm:mb-6 leading-tight">
                  <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                    Foodsphere
                  </span>
                </h1>

                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800 mb-4 sm:mb-6">
                  Tuck into a takeaway today
                </h2>

                <p className="text-sm sm:text-base lg:text-lg text-gray-600 max-w-2xl mx-auto mb-8 sm:mb-12 leading-relaxed px-2">
                  Food is just a click away! Experience the future of food delivery with{" "}
                  <span className="text-orange-600 font-semibold">live kitchen updates</span>,{" "}
                  <span className="text-green-600 font-semibold">safe delivery</span>, and{" "}
                  <span className="text-purple-600 font-semibold">real-time tracking</span>.
                </p>

                {/* Responsive Search Bar */}
                <div className="mb-8 sm:mb-12 px-2">
                  <SearchBar placeHolder="Search by City or Town" onSubmit={handleSearchSubmit} />
                </div>

                {/* Stats Grid - Mobile Optimized */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto px-2">
                  {stats.map((stat, index) => (
                    <div
                      key={index}
                      className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-md sm:shadow-lg border border-gray-100 hover:shadow-lg sm:hover:shadow-xl transition-all duration-300"
                    >
                      <div className="text-orange-500 mb-2 flex justify-center">{stat.icon}</div>
                      <div className="text-lg sm:text-xl font-bold text-gray-900 mb-1">{stat.number}</div>
                      <div className="text-gray-600 text-xs sm:text-sm">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section - Mobile Optimized */}
        <div className="py-12 sm:py-16 lg:py-20 bg-white">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8 sm:mb-12">
              <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-600 px-3 sm:px-4 py-2 rounded-full text-sm font-semibold mb-4 sm:mb-6">
                <Sparkles className="w-4 h-4" />
                Why Choose Foodsphere?
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
                Revolutionary Food Experience
              </h2>
              <p className="text-sm sm:text-base lg:text-lg text-gray-600 max-w-2xl mx-auto px-2">
                Experience the next generation of food delivery with cutting-edge features
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-6xl mx-auto">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className={`${feature.bgColor} rounded-2xl p-6 sm:p-8 border ${feature.borderColor} hover:shadow-lg transition-all duration-300 hover:scale-105`}
                >
                  <div className="flex flex-col items-center text-center space-y-3 sm:space-y-4">
                    <div className={`p-3 sm:p-4 bg-white rounded-xl shadow-md ${feature.color}`}>{feature.icon}</div>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900">{feature.title}</h3>
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* App Download Section - Mobile First */}
        <div className="py-12 sm:py-16 lg:py-20">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl sm:shadow-2xl max-w-6xl mx-auto">
              <div className="p-6 sm:p-8 lg:p-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
                  {/* Content */}
                  <div className="text-white space-y-6 sm:space-y-8 text-center lg:text-left">
                    <div className="inline-flex items-center gap-2 bg-white/20 px-3 sm:px-4 py-2 rounded-full text-sm font-semibold">
                      <Download className="w-4 h-4" />
                      Download Now
                    </div>

                    <div className="space-y-4 sm:space-y-6">
                      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                        Order takeaway <span className="text-yellow-300">even faster!</span>
                      </h2>
                      <p className="text-base sm:text-lg text-white/90 leading-relaxed">
                        Download the Foodsphere App for faster ordering and exclusive features.
                      </p>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-4 sm:gap-6">
                      <div className="bg-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 backdrop-blur-sm">
                        <div className="flex items-center gap-3 justify-center lg:justify-start">
                          <Star className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-300" />
                          <div>
                            <div className="text-xl sm:text-2xl font-bold">4.9★</div>
                            <div className="text-white/80 text-xs sm:text-sm">App Rating</div>
                          </div>
                        </div>
                      </div>
                      <div className="bg-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 backdrop-blur-sm">
                        <div className="flex items-center gap-3 justify-center lg:justify-start">
                          <Clock className="w-6 h-6 sm:w-8 sm:h-8 text-blue-300" />
                          <div>
                            <div className="text-xl sm:text-2xl font-bold">15min</div>
                            <div className="text-white/80 text-xs sm:text-sm">Avg Delivery</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Download Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
                      <button className="flex items-center justify-center gap-3 bg-black text-white px-6 py-4 rounded-xl hover:bg-gray-800 transition-colors shadow-lg">
                        <Download className="w-5 h-5" />
                        <div className="text-left">
                          <div className="text-xs text-gray-300">Download on the</div>
                          <div className="text-base font-semibold">App Store</div>
                        </div>
                      </button>
                      <button className="flex items-center justify-center gap-3 bg-black text-white px-6 py-4 rounded-xl hover:bg-gray-800 transition-colors shadow-lg">
                        <Play className="w-5 h-5" />
                        <div className="text-left">
                          <div className="text-xs text-gray-300">Get it on</div>
                          <div className="text-base font-semibold">Google Play</div>
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* Phone Mockup - Responsive */}
                  <div className="relative flex justify-center order-first lg:order-last">
                    <div className="relative">
                      <div className="w-64 h-[500px] sm:w-72 sm:h-[580px] bg-gray-900 rounded-[2.5rem] sm:rounded-[3rem] p-2 sm:p-3 shadow-2xl">
                        <div className="w-full h-full bg-gradient-to-b from-orange-400 to-red-500 rounded-[2rem] sm:rounded-[2.5rem] relative overflow-hidden">
                          {/* Status Bar */}
                          <div className="flex justify-between items-center p-3 sm:p-4 text-white text-sm">
                            <span>9:41</span>
                            <span>●●●</span>
                          </div>

                          {/* App Content */}
                          <div className="px-4 sm:px-6 py-3 sm:py-4 text-white">
                            <div className="text-center mb-6">
                              <h3 className="text-xl sm:text-2xl font-bold mb-2">Foodsphere</h3>
                              <p className="text-white/80 text-sm">Order Now!</p>
                            </div>

                            {/* Food Item */}
                            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 mb-6">
                              <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-orange-300 rounded-xl flex items-center justify-center text-2xl">
                                  🍔
                                </div>
                                <div>
                                  <div className="font-semibold">Burger Deluxe</div>
                                  <div className="text-white/80 text-sm">Live Kitchen View</div>
                                </div>
                              </div>
                            </div>

                            {/* Order Status */}
                            <div className="space-y-3">
                              <div className="flex items-center gap-3">
                                <CheckCircle className="w-5 h-5 text-green-300" />
                                <span className="text-sm">Order Confirmed</span>
                              </div>
                              <div className="flex items-center gap-3">
                                <Eye className="w-5 h-5 text-blue-300" />
                                <span className="text-sm">Preparing in Kitchen</span>
                              </div>
                              <div className="flex items-center gap-3">
                                <Truck className="w-5 h-5 text-gray-300" />
                                <span className="text-sm text-white/60">Out for Delivery</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Floating Elements */}
                      <div className="absolute -top-3 -left-3 bg-white/20 backdrop-blur-sm rounded-xl p-3 animate-bounce">
                        <Heart className="w-5 h-5 text-white" />
                      </div>
                      <div className="absolute -bottom-3 -right-3 bg-white/20 backdrop-blur-sm rounded-xl p-3 animate-pulse">
                        <Sparkles className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Coming Soon Section */}
        <div className="py-12 sm:py-16 lg:py-20 bg-gray-50">
          <div className="px-4 sm:px-6 lg:px-8 text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full font-semibold mb-6 sm:mb-8">
              <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
              Coming Soon
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
              The Future of Food Delivery
            </h2>

            <p className="text-base sm:text-lg text-gray-600 mb-8 sm:mb-12 max-w-2xl mx-auto">
              Get ready for a revolutionary food delivery experience. Be the first to know when Foodsphere launches!
            </p>

            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100 max-w-2xl mx-auto">
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <input
                  type="email"
                  placeholder="Enter your email for early access"
                  className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm sm:text-base"
                />
                <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 sm:px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 text-sm sm:text-base">
                  Notify Me
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ChatBot />
    </>
  )
}

export default HomePage
