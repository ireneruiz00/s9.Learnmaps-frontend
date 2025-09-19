import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select"

export type LearnmapFormValues = {
  title: string;
  category: string; //category ID
  description?: string;
  tags: string[];
  visibility: "public" | "private";
}

//popup
function LearnMapForm({ onSubmit }: { onSubmit: (data: LearnmapFormValues) => void }) {
  const [categories, setCategories] = useState<{ _id: string; category: string }[]>([])
  const [tagInput, setTagInput] = useState("")
  const { register, handleSubmit, setValue, watch, trigger, formState: { errors } } = useForm<LearnmapFormValues>({
    defaultValues: {
      visibility: "private",
      tags: [], // añadimos tags al estado inicial
    },
  })

  const tags = watch("tags") // siempre obtiene los tags actuales del form

  const handleAddTag = () => {
    if (tagInput && !tags.includes(tagInput)) {
      const newTags = [...tags, tagInput]
      setValue("tags", newTags)
      trigger("tags") // asegura que react-hook-form actualice la validación
      setTagInput("")
    }
  }

  useEffect(() => {
    console.log("Fetching categories from:", `${import.meta.env.VITE_API_URL}/api/categories`)
    fetch(`${import.meta.env.VITE_API_URL}/api/categories`)
      .then((res) => {
      console.log("Categories response:", res.status)
      return res.json()
    })
    .then((data) => {
      console.log("Categories data:", data)
      setCategories(data)
    })
      .catch(err => console.error("Error fetching categories:", err))
  }, [])

  const onFormSubmit = (data: LearnmapFormValues) => {
    console.log("Form submitted with data:", data)
    onSubmit(data)
  }

  const handleFormError = (errors: any) => {
    console.error("Form validation errors:", errors)
  }

  return (
    <form onSubmit={handleSubmit(onFormSubmit, handleFormError)} className="space-y-4">
      {/* Muestra errores de validación */}
      {Object.keys(errors).length > 0 && (
        <div className="text-red-500 text-sm">
          {errors.title && <p>Title is required</p>}
          {errors.category && <p>Category is required</p>}
        </div>
      )}
      <Input
        label="Title"
        {...register("title", { required: true })}
        placeholder="Ej. Frontend Learnmap"
      />

      <Select label="Categoría" {...register("category", { required: true })}>
        <option value="">Select a category</option>
        {categories.map((c) => (
          <option key={c._id} value={c._id}>
            {c.category}
          </option>
        ))}
      </Select>

      <Input
        label="Description (optional)"
        {...register("description")}
        placeholder="Brief description of the learnmap"
      />

      <div>
        <label className="block text-sm font-medium">Tags</label>
        <div className="flex gap-2 mt-1">
          <input
            type="text"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            className="border rounded p-2 flex-1"
          />
          <Button type="button" onClick={handleAddTag}>
            Add
          </Button>
        </div>
        <div className="flex flex-wrap gap-2 mt-2">
          {tags.map((tag, i) => (
            <span
              key={i}
              className="bg-gray-200 px-2 py-1 rounded-full text-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <Select label="Visibility" {...register("visibility")}>
        <option value="private">Private</option>
        <option value="public">Public</option>
      </Select>

      <Button type="submit">Create Learnmap</Button>
    </form>
  )
}

export default LearnMapForm