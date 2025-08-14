"use client"

import { AspectRatio } from "@/components/ui/aspect-ratio"
import { FormControl, FormDescription, FormField, FormItem, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { useFormContext } from "react-hook-form"
import { Upload, ImageIcon, AlertCircle } from "lucide-react"

const ImageSection = () => {
  const { control, watch, setError, clearErrors } = useFormContext()

  const existingImageUrl = watch("imageUrl")

  const validateImageFile = (file: File) => {
    const allowedTypes = ["image/jpeg", "image/jpg", "image/png"]
    const maxSize = 5 * 1024 * 1024 // 5MB in bytes

    if (!allowedTypes.includes(file.type)) {
      return "Only JPG, JPEG, and PNG files are allowed"
    }

    if (file.size > maxSize) {
      return "File size must be less than 5MB"
    }

    return null
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="space-y-2">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Restaurant Image</h2>
        <FormDescription className="text-sm sm:text-base text-gray-600">
          Add an image that will be displayed on your restaurant listing in the search results. Adding a new image will
          overwrite the existing one.
        </FormDescription>
      </div>

      <div className="space-y-4 sm:space-y-6">
        {existingImageUrl && (
          <div className="w-full max-w-md">
            <AspectRatio ratio={16 / 9} className="bg-gray-100 rounded-lg overflow-hidden">
              <img
                src={existingImageUrl || "/placeholder.svg"}
                alt="Restaurant preview"
                className="rounded-lg object-cover h-full w-full"
              />
            </AspectRatio>
          </div>
        )}

        <FormField
          control={control}
          name="imageFile"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <div className="relative">
                  <Input
                    className="bg-white border-2 border-dashed border-gray-300 hover:border-blue-500 transition-colors h-12 sm:h-14 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                    type="file"
                    accept="image/jpeg,image/jpg,image/png,.jpg,.jpeg,.png"
                    onChange={(event) => {
                      const file = event.target.files?.[0]
                      if (file) {
                        const validationError = validateImageFile(file)
                        if (validationError) {
                          setError("imageFile", {
                            type: "manual",
                            message: validationError,
                          })
                          // Clear the file input
                          event.target.value = ""
                          field.onChange(null)
                        } else {
                          clearErrors("imageFile")
                          field.onChange(file)
                        }
                      } else {
                        field.onChange(null)
                      }
                    }}
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <div className="flex items-center gap-2 text-gray-400">
                      <Upload className="h-4 w-4" />
                      <ImageIcon className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </FormControl>
              <FormMessage className="text-xs sm:text-sm" />
              <div className="flex items-start gap-2 mt-2">
                <AlertCircle className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                <div className="text-xs text-gray-500">
                  <p className="font-medium">Image Requirements:</p>
                  <ul className="list-disc list-inside mt-1 space-y-1">
                    <li>Supported formats: JPG, JPEG, PNG only</li>
                    <li>Maximum file size: 5MB</li>
                    <li>Recommended dimensions: 16:9 aspect ratio</li>
                  </ul>
                </div>
              </div>
            </FormItem>
          )}
        />
      </div>
    </div>
  )
}

export default ImageSection
