"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Form, FormControl, FormField, FormItem } from "./ui/form"
import { Search, X, Sparkles, ArrowRight } from "lucide-react"
import { Input } from "./ui/input"
import { Button } from "./ui/button"
import { useEffect, useState } from "react"

const formSchema = z.object({
  searchQuery: z.string({
    required_error: "Restaurant name is required",
  }),
})

export type SearchForm = z.infer<typeof formSchema>

type Props = {
  onSubmit: (formData: SearchForm) => void
  placeHolder: string
  onReset?: () => void
  searchQuery?: string
}

const ResponsiveSearchBar = ({ onSubmit, onReset, placeHolder, searchQuery }: Props) => {
  const [isFocused, setIsFocused] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  const form = useForm<SearchForm>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      searchQuery,
    },
  })

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  useEffect(() => {
    form.reset({ searchQuery })
  }, [form, searchQuery])

  const handleReset = () => {
    form.reset({
      searchQuery: "",
    })

    if (onReset) {
      onReset()
    }
  }

  const hasQuery = !!form.watch("searchQuery")

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      {/* Glow effect when focused */}
      {isFocused && (
        <div className="absolute inset-0 bg-gradient-to-r from-orange-400 via-red-400 to-orange-500 rounded-2xl sm:rounded-3xl blur-lg sm:blur-xl opacity-20 animate-pulse"></div>
      )}

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className={`relative flex items-center gap-1 sm:gap-2 bg-white rounded-2xl sm:rounded-3xl p-1.5 sm:p-2 shadow-lg sm:shadow-xl border-2 transition-all duration-500 w-full ${
            form.formState.errors.searchQuery
              ? "border-red-300 shadow-red-200"
              : isFocused
                ? "border-orange-300 shadow-orange-200 scale-[1.01] sm:scale-[1.02]"
                : "border-gray-100 hover:border-orange-200 shadow-gray-200"
          }`}
        >
          {/* Search Icon with Animation */}
          <div className="ml-1 sm:ml-2 flex-shrink-0">
            <div
              className={`p-2 sm:p-3 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl sm:rounded-2xl shadow-md sm:shadow-lg transition-all duration-300 ${
                isFocused ? "scale-105 sm:scale-110 rotate-1 sm:rotate-3" : "scale-100 rotate-0"
              }`}
            >
              <Search strokeWidth={2.5} size={isMobile ? 18 : 22} className="text-white" />
            </div>
          </div>

          {/* Input Field */}
          <FormField
            control={form.control}
            name="searchQuery"
            render={({ field }) => (
              <FormItem className="flex-1 min-w-0">
                <FormControl>
                  <div className="relative">
                    <Input
                      {...field}
                      className="border-none shadow-none text-base sm:text-lg focus-visible:ring-0 bg-transparent placeholder:text-gray-400 px-2 sm:px-4 py-2 sm:py-3 w-full"
                      placeholder={isMobile ? "Search city..." : placeHolder}
                      onFocus={() => setIsFocused(true)}
                      onBlur={() => setIsFocused(false)}
                    />
                    {!hasQuery && !isMobile && (
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden sm:flex items-center gap-1 text-gray-400 pointer-events-none">
                        <Sparkles className="w-4 h-4 text-orange-400 animate-pulse" />
                        <span className="text-sm whitespace-nowrap">Try "Pizza" or "Sushi"</span>
                      </div>
                    )}
                  </div>
                </FormControl>
              </FormItem>
            )}
          />

          {/* Action Buttons */}
          <div className="flex items-center gap-1 sm:gap-2 mr-1 sm:mr-2 flex-shrink-0">
            {/* Clear Button */}
            {hasQuery && (
              <Button
                onClick={handleReset}
                type="button"
                variant="ghost"
                size="icon"
                className="rounded-xl sm:rounded-2xl text-gray-500 hover:text-gray-700 hover:bg-gray-100 w-8 h-8 sm:w-10 sm:h-10 flex-shrink-0"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </Button>
            )}

            {/* Search Button */}
            <Button
              type="submit"
              className={`relative overflow-hidden rounded-xl sm:rounded-2xl bg-gradient-to-r from-orange-500 via-red-500 to-orange-600 text-white shadow-md sm:shadow-lg hover:shadow-lg sm:hover:shadow-xl transition-all duration-300 group flex-shrink-0 ${
                isMobile ? "px-4 py-2 h-10 text-sm" : "px-6 py-3 h-12 text-base"
              }`}
            >
              {/* Animated background */}
              <div className="absolute inset-0 bg-gradient-to-r from-orange-600 via-red-600 to-orange-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              {/* Button content */}
              <span className="relative flex items-center gap-1 sm:gap-2 font-semibold">
                {isMobile ? (
                  <Search className="w-4 h-4" />
                ) : (
                  <>
                    Search
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </>
                )}
              </span>
            </Button>
          </div>
        </form>
      </Form>

      {/* Error message */}
      {form.formState.errors.searchQuery && (
        <div className="absolute -bottom-6 sm:-bottom-8 left-0 right-0 text-center">
          <p className="text-xs sm:text-sm text-red-500 font-medium animate-shake">Please enter a restaurant name</p>
        </div>
      )}

      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px); }
          75% { transform: translateX(4px); }
        }
        
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
      `}</style>
    </div>
  )
}

export default ResponsiveSearchBar
