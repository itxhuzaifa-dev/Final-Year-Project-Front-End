"use client"

import { Button } from "@/components/ui/button"
import { FormDescription, FormField, FormItem } from "@/components/ui/form"
import { useFieldArray, useFormContext } from "react-hook-form"
import MenuItemInput from "./MenuItemInput"
import { Plus } from "lucide-react"

const MenuSection = () => {
  const { control } = useFormContext()

  const { fields, append, remove } = useFieldArray({
    control,
    name: "menuItems",
  })

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="space-y-2">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Menu</h2>
        <FormDescription className="text-sm sm:text-base text-gray-600">
          Create your menu and give each item a name and a price
        </FormDescription>
      </div>
      <FormField
        control={control}
        name="menuItems"
        render={() => (
          <FormItem className="space-y-3 sm:space-y-4">
            {fields.map((_, index) => (
              <MenuItemInput key={index} index={index} removeMenuItem={() => remove(index)} />
            ))}
          </FormItem>
        )}
      />
      <Button
        type="button"
        onClick={() => append({ name: "", price: "" })}
        variant="outline"
        className="w-full sm:w-auto flex items-center gap-2 border-2 border-dashed border-gray-300 hover:border-blue-500 hover:bg-blue-50 transition-all duration-200 py-3 px-6"
      >
        <Plus className="h-4 w-4" />
        Add Menu Item
      </Button>
    </div>
  )
}

export default MenuSection
