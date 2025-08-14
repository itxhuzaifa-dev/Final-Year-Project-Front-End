"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { useFormContext } from "react-hook-form"
import { Trash2 } from "lucide-react"

type Props = {
  index: number
  removeMenuItem: () => void
}

const MenuItemInput = ({ index, removeMenuItem }: Props) => {
  const { control } = useFormContext()

  const handleNumericInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Prevent negative sign and other non-numeric characters except decimal point
    if (e.key === "-" || e.key === "e" || e.key === "E" || e.key === "+") {
      e.preventDefault()
    }
  }

  return (
    <div className="bg-white p-4 sm:p-6 rounded-lg border border-gray-200 shadow-sm">
      <div className="flex flex-col gap-4 sm:gap-6">
        {/* Mobile Layout - Stacked */}
        <div className="block sm:hidden space-y-4">
          <FormField
            control={control}
            name={`menuItems.${index}.name`}
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium text-gray-700">Item Name</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder="Cheese Pizza"
                    className="bg-white border-2 border-gray-200 focus:border-blue-500 transition-colors h-12"
                  />
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />
          <FormField
            control={control}
            name={`menuItems.${index}.price`}
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium text-gray-700">Price (Rs.)</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder="8.00"
                    className="bg-white border-2 border-gray-200 focus:border-blue-500 transition-colors h-12"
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
                <FormMessage className="text-xs" />
                <p className="text-xs text-gray-500 mt-1">Must be a positive number</p>
              </FormItem>
            )}
          />
          <Button
            type="button"
            onClick={removeMenuItem}
            variant="destructive"
            className="w-full flex items-center gap-2 py-3"
          >
            <Trash2 className="h-4 w-4" />
            Remove Item
          </Button>
        </div>

        {/* Desktop Layout - Side by side */}
        <div className="hidden sm:flex sm:items-end sm:gap-4 lg:gap-6">
          <FormField
            control={control}
            name={`menuItems.${index}.name`}
            render={({ field }) => (
              <FormItem className="flex-1">
                <FormLabel className="text-sm font-medium text-gray-700">Item Name</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder="Cheese Pizza"
                    className="bg-white border-2 border-gray-200 focus:border-blue-500 transition-colors h-12"
                  />
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />
          <FormField
            control={control}
            name={`menuItems.${index}.price`}
            render={({ field }) => (
              <FormItem className="w-32 lg:w-40">
                <FormLabel className="text-sm font-medium text-gray-700">Price (Rs.)</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder="8.00"
                    className="bg-white border-2 border-gray-200 focus:border-blue-500 transition-colors h-12"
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
                <FormMessage className="text-xs" />
                <p className="text-xs text-gray-500 mt-1">Must be positive</p>
              </FormItem>
            )}
          />
          <Button
            type="button"
            onClick={removeMenuItem}
            variant="destructive"
            size="lg"
            className="flex items-center gap-2 h-12 px-4"
          >
            <Trash2 className="h-4 w-4" />
            <span className="hidden lg:inline">Remove</span>
          </Button>
        </div>
      </div>
    </div>
  )
}

export default MenuItemInput
