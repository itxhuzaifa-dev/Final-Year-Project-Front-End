"use client"

import type React from "react"

import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { useFormContext } from "react-hook-form"

const DetailsSection = () => {
  const { control } = useFormContext()

  const handleAlphabeticInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Allow backspace, delete, tab, escape, enter, and navigation keys
    if (
      [8, 9, 27, 13, 46, 37, 38, 39, 40].includes(e.keyCode) ||
      // Allow Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+X, Ctrl+Z
      (e.keyCode === 65 && e.ctrlKey) ||
      (e.keyCode === 67 && e.ctrlKey) ||
      (e.keyCode === 86 && e.ctrlKey) ||
      (e.keyCode === 88 && e.ctrlKey) ||
      (e.keyCode === 90 && e.ctrlKey)
    ) {
      return
    }
    // Prevent input if not alphabetic or space
    if (!/[a-zA-Z\s]/.test(e.key)) {
      e.preventDefault()
    }
  }

  const handleNumericInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Prevent negative sign and other non-numeric characters except decimal point
    if (e.key === "-" || e.key === "e" || e.key === "E" || e.key === "+") {
      e.preventDefault()
    }
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="space-y-2">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Details</h2>
        <FormDescription className="text-sm sm:text-base text-gray-600">
          Enter the details about your restaurant
        </FormDescription>
      </div>

      <div className="space-y-4 sm:space-y-6">
        <FormField
          control={control}
          name="restaurantName"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm sm:text-base font-medium">Restaurant Name</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  className="bg-white border-2 border-gray-200 focus:border-blue-500 transition-colors text-sm sm:text-base h-10 sm:h-12"
                  placeholder="Enter your restaurant name"
                />
              </FormControl>
              <FormMessage className="text-xs sm:text-sm" />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          <FormField
            control={control}
            name="city"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm sm:text-base font-medium">City</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    className="bg-white border-2 border-gray-200 focus:border-blue-500 transition-colors text-sm sm:text-base h-10 sm:h-12"
                    placeholder="Enter city"
                    onKeyDown={handleAlphabeticInput}
                    onChange={(e) => {
                      // Remove any non-alphabetic characters except spaces
                      const value = e.target.value.replace(/[^a-zA-Z\s]/g, "")
                      field.onChange(value)
                    }}
                  />
                </FormControl>
                <FormMessage className="text-xs sm:text-sm" />
                <p className="text-xs text-gray-500 mt-1">Only letters and spaces are allowed</p>
              </FormItem>
            )}
          />
          <FormField
            control={control}
            name="country"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm sm:text-base font-medium">Country</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    className="bg-white border-2 border-gray-200 focus:border-blue-500 transition-colors text-sm sm:text-base h-10 sm:h-12"
                    placeholder="Enter country"
                    onKeyDown={handleAlphabeticInput}
                    onChange={(e) => {
                      // Remove any non-alphabetic characters except spaces
                      const value = e.target.value.replace(/[^a-zA-Z\s]/g, "")
                      field.onChange(value)
                    }}
                  />
                </FormControl>
                <FormMessage className="text-xs sm:text-sm" />
                <p className="text-xs text-gray-500 mt-1">Only letters and spaces are allowed</p>
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <FormField
            control={control}
            name="deliveryPrice"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm sm:text-base font-medium">Delivery Price (Rs.)</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    className="bg-white border-2 border-gray-200 focus:border-blue-500 transition-colors text-sm sm:text-base h-10 sm:h-12"
                    placeholder="1.50"
                    type="number"
                    step="0.01"
                    min="0"
                    onKeyDown={handleNumericInput}
                    onChange={(e) => {
                      const value = Number.parseFloat(e.target.value)
                      if (value < 0 || isNaN(value)) {
                        field.onChange(0)
                      } else {
                        field.onChange(e.target.value)
                      }
                    }}
                  />
                </FormControl>
                <FormMessage className="text-xs sm:text-sm" />
                <p className="text-xs text-gray-500 mt-1">Must be a positive number</p>
              </FormItem>
            )}
          />
          <FormField
            control={control}
            name="estimatedDeliveryTime"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm sm:text-base font-medium">Estimated Delivery Time (minutes)</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    className="bg-white border-2 border-gray-200 focus:border-blue-500 transition-colors text-sm sm:text-base h-10 sm:h-12"
                    placeholder="30"
                    type="number"
                    min="1"
                    onKeyDown={handleNumericInput}
                    onChange={(e) => {
                      const value = Number.parseInt(e.target.value)
                      if (value < 1 || isNaN(value)) {
                        field.onChange(1)
                      } else {
                        field.onChange(e.target.value)
                      }
                    }}
                  />
                </FormControl>
                <FormMessage className="text-xs sm:text-sm" />
                <p className="text-xs text-gray-500 mt-1">Must be at least 1 minute</p>
              </FormItem>
            )}
          />
          <FormField
            control={control}
            name="liveLink"
            render={({ field }) => (
              <FormItem className="sm:col-span-2 lg:col-span-1">
                <FormLabel className="text-sm sm:text-base font-medium">Live Stream Link</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    className="bg-white border-2 border-gray-200 focus:border-blue-500 transition-colors text-sm sm:text-base h-10 sm:h-12"
                    placeholder="https://www.youtube.com/live/"
                    type="text"
                  />
                </FormControl>
                <FormMessage className="text-xs sm:text-sm" />
              </FormItem>
            )}
          />
        </div>
      </div>
    </div>
  )
}

export default DetailsSection
