"use client"

import { Form } from "@/components/ui/form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import DetailsSection from "./DetailsSection"
import { Separator } from "@/components/ui/separator"
import CuisinesSection from "./CuisinesSection"
import MenuSection from "./MenuSection"
import ImageSection from "./ImageSection"
import LoadingButton from "@/components/LoadingButton"
import { Button } from "@/components/ui/button"
import type { Restaurant } from "@/types"
import { useEffect } from "react"

const formSchema = z
  .object({
    restaurantName: z.string({
      required_error: "restuarant name is required",
    }),
    city: z.string({
      required_error: "city is required",
    }),
    country: z.string({
      required_error: "country is required",
    }),
    deliveryPrice: z.coerce.number({
      required_error: "delivery price is required",
      invalid_type_error: "must be a valid number",
    }),
    estimatedDeliveryTime: z.coerce.number({
      required_error: "estimated delivery time is required",
      invalid_type_error: "must be a valid number",
    }),
    liveLink: z.coerce.string({
      required_error: "Link Must be Required to Live",
      invalid_type_error: "must be a valid Link",
    }),
    cuisines: z.array(z.string()).nonempty({
      message: "please select at least one item",
    }),
    menuItems: z.array(
      z.object({
        name: z.string().min(1, "name is required"),
        price: z.coerce.number().min(1, "price is required"),
      }),
    ),
    imageUrl: z.string().optional(),
    imageFile: z.instanceof(File, { message: "image is required" }).optional(),
  })
  .refine((data) => data.imageUrl || data.imageFile, {
    message: "Either image URL or image File must be provided",
    path: ["imageFile"],
  })

type RestaurantFormData = z.infer<typeof formSchema>

type Props = {
  restaurant?: Restaurant
  onSave: (restaurantFormData: FormData) => void
  isLoading: boolean
}

const ManageRestaurantForm = ({ onSave, isLoading, restaurant }: Props) => {
  const form = useForm<RestaurantFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      cuisines: [],
      menuItems: [{ name: "", price: 0 }],
    },
  })

  useEffect(() => {
    if (!restaurant) {
      return
    }

    // price lowest domination of 100 = 100 paisa == 1 PKR
    const deliveryPriceFormatted = Number.parseInt((restaurant.deliveryPrice / 100).toFixed(2))

    const menuItemsFormatted = restaurant.menuItems.map((item) => ({
      ...item,
      price: Number.parseInt((item.price / 100).toFixed(2)),
    }))

    const updatedRestaurant = {
      ...restaurant,
      deliveryPrice: deliveryPriceFormatted,
      menuItems: menuItemsFormatted,
    }

    form.reset(updatedRestaurant)
  }, [form, restaurant])

  const onSubmit = (formDataJson: RestaurantFormData) => {
    const formData = new FormData()

    formData.append("restaurantName", formDataJson.restaurantName)
    formData.append("city", formDataJson.city)
    formData.append("country", formDataJson.country)

    formData.append("deliveryPrice", (formDataJson.deliveryPrice * 100).toString())
    formData.append("estimatedDeliveryTime", formDataJson.estimatedDeliveryTime.toString())
    formData.append("liveLink", formDataJson.liveLink.toString())
    formDataJson.cuisines.forEach((cuisine, index) => {
      formData.append(`cuisines[${index}]`, cuisine)
    })
    formDataJson.menuItems.forEach((menuItem, index) => {
      formData.append(`menuItems[${index}][name]`, menuItem.name)
      formData.append(`menuItems[${index}][price]`, (menuItem.price * 100).toString())
    })

    if (formDataJson.imageFile) {
      formData.append(`imageFile`, formDataJson.imageFile)
    }

    onSave(formData)
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-6 sm:space-y-8 bg-gray-50 p-4 sm:p-6 lg:p-10 rounded-lg sm:rounded-xl"
        >
          <DetailsSection />
          <Separator className="my-6 sm:my-8" />
          <CuisinesSection />
          <Separator className="my-6 sm:my-8" />
          <MenuSection />
          <Separator className="my-6 sm:my-8" />
          <ImageSection />
          <div className="pt-4 sm:pt-6">
            {isLoading ? (
              <LoadingButton />
            ) : (
              <Button type="submit" className="w-full sm:w-auto px-8 py-3 text-base font-semibold">
                Submit
              </Button>
            )}
          </div>
        </form>
      </Form>
    </div>
  )
}

export default ManageRestaurantForm
