"use client"

import { Button } from "./ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu"
import { ChevronDown, SortAsc, Star, Clock, DollarSign, Sparkles } from "lucide-react"

type Props = {
  onChange: (value: string) => void
  sortOption: string
}

const SORT_OPTIONS = [
  {
    label: "Best Match",
    value: "bestMatch",
    icon: Star,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    description: "Recommended for you"
  },
  {
    label: "Delivery Price",
    value: "deliveryPrice",
    icon: DollarSign,
    color: "text-green-600",
    bgColor: "bg-green-50",
    description: "Lowest price first"
  },
  {
    label: "Delivery Time",
    value: "estimatedDeliveryTime",
    icon: Clock,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    description: "Fastest delivery"
  },
]

const SortOptionDropdown = ({ onChange, sortOption }: Props) => {
  const selectedOption = SORT_OPTIONS.find((option) => option.value === sortOption) || SORT_OPTIONS[0]
  const Icon = selectedOption.icon

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="bg-white hover:bg-gray-50 border-2 border-gray-200 hover:border-orange-300 text-gray-700 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 min-w-[200px] h-12 group"
        >
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-3">
              <div className={`p-1.5 rounded-lg ${selectedOption.bgColor} group-hover:scale-110 transition-transform duration-300`}>
                <Icon className={`w-4 h-4 ${selectedOption.color}`} />
              </div>
              <span className="font-semibold">{selectedOption.label}</span>
            </div>
            <ChevronDown className="w-4 h-4 ml-2 group-hover:rotate-180 transition-transform duration-300" />
          </div>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-[250px] bg-white/95 backdrop-blur-xl border-0 shadow-2xl rounded-2xl p-2">
        <div className="px-3 py-2 mb-2">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider flex items-center gap-2">
            <SortAsc className="w-3 h-3" />
            Sort By
          </p>
        </div>
        {SORT_OPTIONS.map((option) => {
          const OptionIcon = option.icon
          const isSelected = option.value === sortOption
          
          return (
            <DropdownMenuItem
              key={option.value}
              className={`cursor-pointer rounded-xl p-3 mb-1 transition-all duration-200 ${
                isSelected 
                  ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg' 
                  : 'hover:bg-gray-100'
              }`}
              onClick={() => onChange(option.value)}
            >
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${isSelected ? 'bg-white/20' : option.bgColor}`}>
                    <OptionIcon className={`w-4 h-4 ${isSelected ? 'text-white' : option.color}`} />
                  </div>
                  <div>
                    <p className={`font-semibold ${isSelected ? 'text-white' : 'text-gray-800'}`}>
                      {option.label}
                    </p>
                    <p className={`text-xs ${isSelected ? 'text-white/80' : 'text-gray-500'}`}>
                      {option.description}
                    </p>
                  </div>
                </div>
                {isSelected && (
                  <Sparkles className="w-4 h-4 text-yellow-300 animate-pulse" />
                )}
              </div>
            </DropdownMenuItem>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default SortOptionDropdown