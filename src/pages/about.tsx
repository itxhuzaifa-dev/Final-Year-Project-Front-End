"use client"
import { Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"

const About = () => {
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
          <h1 className="text-4xl font-bold text-gray-900 mb-6">About FoodSphere</h1>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 mb-4">
              FoodSphere is a revolutionary food delivery platform that connects customers with local restaurants.
            </p>

            <p className="text-gray-700 mb-4">
              Founded in 2024, we're committed to providing fast, reliable food delivery with innovative features like
              live kitchen updates and real-time tracking.
            </p>

            <p className="text-gray-700">
              Our mission is to make food ordering simple, transparent, and enjoyable for everyone.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
