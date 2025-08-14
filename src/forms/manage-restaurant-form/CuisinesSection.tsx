import { FormDescription, FormField, FormItem, FormMessage } from "@/components/ui/form"
import { cuisineList } from "@/config/restaurant-options-config"
import { useFormContext } from "react-hook-form"
import CuisineCheckbox from "./CuisineCheckbox"

const CuisinesSection = () => {
  const { control } = useFormContext()

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="space-y-2">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Cuisines</h2>
        <FormDescription className="text-sm sm:text-base text-gray-600">
          Select the cuisines that your restaurant serves
        </FormDescription>
      </div>
      <FormField
        control={control}
        name="cuisines"
        render={({ field }) => (
          <FormItem>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 sm:gap-3">
              {cuisineList.map((cuisineItem, index) => (
                <CuisineCheckbox key={index} cuisine={cuisineItem} field={field} />
              ))}
            </div>
            <FormMessage className="text-xs sm:text-sm mt-2" />
          </FormItem>
        )}
      />
    </div>
  )
}

export default CuisinesSection
