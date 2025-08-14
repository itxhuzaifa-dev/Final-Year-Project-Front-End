"use client"

import { cuisineList } from "@/config/restaurant-options-config"
import { Label } from "./ui/label"
import { Check, ChevronDown, ChevronUp, Filter, X, Sparkles, ChefHat } from "lucide-react"
import type { ChangeEvent } from "react"
import { Button } from "./ui/button"
import { Badge } from "./ui/badge"

type Props = {
  onChange: (cuisines: string[]) => void
  selectedCuisines: string[]
  isExpanded: boolean
  onExpandedClick: () => void
}

// Cuisine icons mapping (you can expand this)
const cuisineIcons: Record<string, string> = {
  "Italian": "🍕",
  "Chinese": "🥟",
  "Indian": "🍛",
  "Mexican": "🌮",
  "Japanese": "🍱",
  "Thai": "🍜",
  "American": "🍔",
  "French": "🥐",
  "Mediterranean": "🥙",
  "Korean": "🍖",
  "Vietnamese": "🍲",
  "Greek": "🥗"
}

const CuisineFilter = ({ onChange, selectedCuisines, isExpanded, onExpandedClick }: Props) => {
  const handleCuisinesChange = (event: ChangeEvent<HTMLInputElement>) => {
    const clickedCuisine = event.target.value
    const isChecked = event.target.checked

    const newCuisinesList = isChecked
      ? [...selectedCuisines, clickedCuisine]
      : selectedCuisines.filter((cuisine) => cuisine !== clickedCuisine)

    onChange(newCuisinesList)
  }

  const handleCuisinesReset = () => onChange([])

  return (
    <div className="bg-gradient-to-br from-orange-50 via-white to-amber-50 rounded-3xl p-6 shadow-xl border border-orange-100">
      {/* Enhanced Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="p-3 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl shadow-lg">
              <ChefHat className="w-5 h-5 text-white" />
            </div>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-800">Cuisine Types</h3>
            <p className="text-xs text-gray-500 mt-0.5">Select your favorites</p>
          </div>
        </div>

        {selectedCuisines.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            className="bg-gradient-to-r from-red-500 to-orange-500 text-white hover:from-red-600 hover:to-orange-600 rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
            onClick={handleCuisinesReset}
          >
            <X className="w-4 h-4 mr-1" />
            Clear ({selectedCuisines.length})
          </Button>
        )}
      </div>

      {/* Selected cuisines summary */}
      {selectedCuisines.length > 0 && (
        <div className="mb-4 p-3 bg-gradient-to-r from-orange-100 to-amber-100 rounded-xl">
          <p className="text-sm font-medium text-orange-700 flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            {selectedCuisines.length} cuisine{selectedCuisines.length > 1 ? 's' : ''} selected
          </p>
        </div>
      )}

      {/* Enhanced Filter Options */}
      <div className="space-y-2">
        {cuisineList.slice(0, isExpanded ? cuisineList.length : 7).map((cuisine, index) => {
          const isSelected = selectedCuisines.includes(cuisine)
          const icon = cuisineIcons[cuisine] || "🍽️"
          
          return (
            <div className="relative" key={index}>
              <input
                id={`cuisine_${cuisine}`}
                type="checkbox"
                className="hidden"
                value={cuisine}
                checked={isSelected}
                onChange={handleCuisinesChange}
              />
              <Label
                htmlFor={`cuisine_${cuisine}`}
                className={`relative flex items-center cursor-pointer text-sm rounded-2xl px-4 py-3.5 font-medium transition-all duration-300 overflow-hidden group ${
                  isSelected
                    ? "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg transform scale-[1.02]"
                    : "bg-white hover:bg-gray-50 text-gray-700 border-2 border-gray-200 hover:border-orange-300 shadow-sm hover:shadow-md"
                }`}
              >
                {/* Background animation for selected items */}
                {isSelected && (
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                )}
                
                <div className="relative flex items-center gap-3 w-full">
                  {/* Checkbox indicator */}
                  <div
                    className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-all duration-200 ${
                      isSelected 
                        ? "border-white bg-white/20 scale-110" 
                        : "border-gray-300 group-hover:border-orange-400"
                    }`}
                  >
                    {isSelected && <Check size={14} strokeWidth={3} className="text-white animate-scale-in" />}
                  </div>
                  
                  {/* Cuisine icon */}
                  <span className="text-lg">{icon}</span>
                  
                  {/* Cuisine name */}
                  <span className="flex-1">{cuisine}</span>
                  
                  {/* Hover indicator */}
                  {!isSelected && (
                    <div className="w-2 h-2 bg-orange-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  )}
                </div>
              </Label>
            </div>
          )
        })}

        {/* Enhanced Expand Button */}
        <Button
          onClick={onExpandedClick}
          variant="ghost"
          className="w-full mt-4 bg-gradient-to-r from-gray-50 to-gray-100 hover:from-gray-100 hover:to-gray-200 text-gray-700 rounded-2xl transition-all duration-300 group h-12"
        >
          <span className="flex items-center gap-2 font-medium">
            {isExpanded ? (
              <>
                Show Less 
                <ChevronUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform duration-300" />
              </>
            ) : (
              <>
                Show All {cuisineList.length} Cuisines
                <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform duration-300" />
              </>
            )}
          </span>
        </Button>
      </div>

      <style jsx>{`
        @keyframes scale-in {
          from {
            transform: scale(0);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        
        .animate-scale-in {
          animation: scale-in 0.2s ease-out;
        }
      `}</style>
    </div>
  )
}

export default CuisineFilter