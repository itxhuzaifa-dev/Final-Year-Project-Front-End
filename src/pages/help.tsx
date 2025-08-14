"use client"
import { Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"

const Help = () => {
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
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Help Center</h1>

          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">Contact Support</h2>
              <p className="text-gray-700">Email: help@foodsphere.com</p>
              <p className="text-gray-700">Phone: +1 (555) 123-4567</p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">Common Questions</h2>
              <ul className="space-y-2 text-gray-700">
                <li>• How do I track my order?</li>
                <li>• What payment methods do you accept?</li>
                <li>• How do I cancel my order?</li>
                <li>• What are your delivery hours?</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Help
