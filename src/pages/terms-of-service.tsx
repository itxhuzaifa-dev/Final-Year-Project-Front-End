"use client"
import { Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"

const TermsOfService = () => {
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
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Terms of Service</h1>

          <div className="space-y-4 text-gray-700">
            <p>
              <strong>Last updated:</strong> December 15, 2024
            </p>

            <p>These Terms of Service govern your use of FoodSphere. By using our service, you agree to these terms.</p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-6 mb-3">Service Description</h2>
            <p>FoodSphere connects users with local restaurants for food delivery and pickup services.</p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-6 mb-3">User Responsibilities</h2>
            <p>You agree to use our service lawfully and provide accurate information when placing orders.</p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-6 mb-3">Contact Us</h2>
            <p>If you have questions about these Terms, contact us at legal@foodsphere.com</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TermsOfService
