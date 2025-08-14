"use client"
import { Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"

const Careers = () => {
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
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Careers</h1>

          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">Join Our Team</h2>
              <p className="text-gray-700 mb-4">
                Help us revolutionize food delivery and build the future of how people discover and enjoy food.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Current Openings</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Software Engineer</li>
                <li>• Product Manager</li>
                <li>• UX Designer</li>
                <li>• Marketing Specialist</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Contact</h3>
              <p className="text-gray-700">careers@foodsphere.com</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Careers
