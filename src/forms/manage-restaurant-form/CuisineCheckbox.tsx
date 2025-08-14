import { Checkbox } from "@/components/ui/checkbox"
import { FormControl, FormItem, FormLabel } from "@/components/ui/form"
import type { ControllerRenderProps, FieldValues } from "react-hook-form"

type Props = {
  cuisine: string
  field: ControllerRenderProps<FieldValues, "cuisines">
}

const CuisineCheckbox = ({ cuisine, field }: Props) => {
  return (
    <FormItem className="flex flex-row items-center space-x-2 sm:space-x-3 space-y-0 p-2 sm:p-3 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all duration-200">
      <FormControl>
        <Checkbox
          className="bg-white border-2 border-gray-300 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600 h-4 w-4 sm:h-5 sm:w-5"
          checked={field.value.includes(cuisine)}
          onCheckedChange={(checked) => {
            if (checked) {
              field.onChange([...field.value, cuisine])
            } else {
              field.onChange(field.value.filter((value: string) => value !== cuisine))
            }
          }}
        />
      </FormControl>
      <FormLabel className="text-xs sm:text-sm font-medium text-gray-700 cursor-pointer flex-1 leading-tight">
        {cuisine}
      </FormLabel>
    </FormItem>
  )
}

export default CuisineCheckbox
