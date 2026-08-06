"use client"

import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const productSchema = z.object({
  name: z.string().min(1, "请输入名称"),
  description: z.string().min(1, "请输入描述"),
  price: z.number({ message: "价格必须是数字" }).gt(0, "价格必须大于0"),
  image: z.string().min(1, "请输入图片链接"),
  calories: z.number({ message: "热量必须是数字" }).gte(0, "热量不能小于0"),
  protein: z.number({ message: "蛋白质必须是数字" }).gte(0),
  fat: z.number({ message: "脂肪必须是数字" }).gte(0),
  carbs: z.number({ message: "碳水必须是数字" }).gte(0),
  fiber: z.number({ message: "纤维必须是数字" }).gte(0),
  sodium: z.number({ message: "钠必须是数字" }).gte(0),
  stock: z.number({ message: "库存必须是数字" }).int().gte(0),
  featured: z.boolean(),
  categoryId: z.string().min(1, "请选择分类"),
})

type ProductFormValues = z.infer<typeof productSchema>

export interface Product {
  id?: string
  name: string
  description: string
  price: number
  image: string
  calories: number
  protein: number
  fat: number
  carbs: number
  fiber: number
  sodium: number
  stock: number
  featured: boolean
  categoryId: string
}

interface Category {
  id: string
  name: string
}

interface ProductFormProps {
  initialData: Product | null
  categories: Category[]
  onSubmit: (data: ProductFormValues) => void | Promise<void>
}

export function ProductForm({ initialData, categories, onSubmit }: ProductFormProps) {
  const isEdit = initialData !== null

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: initialData
      ? {
          name: initialData.name,
          description: initialData.description,
          price: initialData.price,
          image: initialData.image,
          calories: initialData.calories,
          protein: initialData.protein,
          fat: initialData.fat,
          carbs: initialData.carbs,
          fiber: initialData.fiber,
          sodium: initialData.sodium,
          stock: initialData.stock,
          featured: initialData.featured,
          categoryId: initialData.categoryId,
        }
      : {
          name: "",
          description: "",
          price: 0,
          image: "",
          calories: 0,
          protein: 0,
          fat: 0,
          carbs: 0,
          fiber: 0,
          sodium: 0,
          stock: 999,
          featured: false,
          categoryId: "",
        },
  })

  const numberFields = [
    { name: "calories", label: "热量" },
    { name: "protein", label: "蛋白质 (g)" },
    { name: "fat", label: "脂肪 (g)" },
    { name: "carbs", label: "碳水 (g)" },
    { name: "fiber", label: "纤维 (g)" },
    { name: "sodium", label: "钠 (mg)" },
  ] as const

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Name */}
      <div className="space-y-1.5">
        <label htmlFor="name" className="text-sm font-medium">
          名称
        </label>
        <Input id="name" {...register("name")} placeholder="商品名称" />
        {errors.name && (
          <p className="text-sm text-destructive">{errors.name.message}</p>
        )}
      </div>

      {/* Description */}
      <div className="space-y-1.5">
        <label htmlFor="description" className="text-sm font-medium">
          描述
        </label>
        <Textarea
          id="description"
          {...register("description")}
          placeholder="商品描述"
          rows={3}
        />
        {errors.description && (
          <p className="text-sm text-destructive">{errors.description.message}</p>
        )}
      </div>

      {/* Price & Image URL */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="price" className="text-sm font-medium">
            价格
          </label>
          <Input
            id="price"
            type="number"
            step="0.01"
            {...register("price", { valueAsNumber: true })}
            placeholder="0.00"
          />
          {errors.price && (
            <p className="text-sm text-destructive">{errors.price.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="image" className="text-sm font-medium">
            图片链接
          </label>
          <Input
            id="image"
            {...register("image")}
            placeholder="https://example.com/image.jpg"
          />
          {errors.image && (
            <p className="text-sm text-destructive">{errors.image.message}</p>
          )}
        </div>
      </div>

      {/* Category & Stock */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="categoryId" className="text-sm font-medium">
            分类
          </label>
          <Controller
            name="categoryId"
            control={control}
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger>
                  <SelectValue placeholder="选择分类" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>
                      {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.categoryId && (
            <p className="text-sm text-destructive">{errors.categoryId.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="stock" className="text-sm font-medium">
            库存
          </label>
          <Input
            id="stock"
            type="number"
            {...register("stock", { valueAsNumber: true })}
            placeholder="999"
          />
          {errors.stock && (
            <p className="text-sm text-destructive">{errors.stock.message}</p>
          )}
        </div>
      </div>

      {/* Nutrition fields — 2-column grid */}
      <div>
        <h3 className="mb-3 text-sm font-semibold">营养成分 (每份)</h3>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {numberFields.map(({ name, label }) => (
            <div key={name} className="space-y-1.5">
              <label htmlFor={name} className="text-sm font-medium">
                {label}
              </label>
              <Input
                id={name}
                type="number"
                step="0.1"
                {...register(name, { valueAsNumber: true })}
                placeholder="0"
              />
              {errors[name] && (
                <p className="text-sm text-destructive">{errors[name]?.message}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Featured checkbox */}
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="featured"
          {...register("featured")}
          className="h-4 w-4 rounded border-input text-primary focus:ring-2 focus:ring-ring/50"
        />
        <label htmlFor="featured" className="text-sm font-medium">
          精选商品
        </label>
      </div>

      {/* Submit */}
      <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
        {isEdit ? "更新商品" : "创建商品"}
      </Button>
    </form>
  )
}
