"use client"
import { Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Privacy Policy</h1>

          <div className="space-y-4 text-gray-700">
            <p>
              <strong>Last updated:</strong> December 15, 2024
            </p>

            <p>
              At FoodSphere, we take your privacy seriously. This Privacy Policy explains how we collect, use, and
              protect your information.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-6 mb-3">Information We Collect</h2>
            <p>
              We collect information you provide directly to us, such as when you create an account or place an order.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-6 mb-3">How We Use Your Information</h2>
            <p>We use your information to provide our services, process orders, and communicate with you.</p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-6 mb-3">Contact Us</h2>
            <p>If you have questions about this Privacy Policy, contact us at privacy@foodsphere.com</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PrivacyPolicy
