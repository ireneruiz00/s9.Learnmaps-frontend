import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select"

export type LearnmapFormValues = {
  title: string;
  category: string; //category ID
  description?: string;
  visibility: "public" | "private";
  tags: string[];
}

//popup
function LearnMapForm({ onSubmit }: { onSubmit: (data: LearnmapFormValues) => void }) {
  const { register, handleSubmit, setValue } = useForm<LearnmapFormValues>({
    defaultValues: {
      visibility: "private",
    },
  })
  const [categories, setCategories] = useState<{ _id: string; category: string }[]>([])
  const [tagInput, setTagInput] = useState("")
  const [tags, setTags] = useState<string[]>([])

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/categories`)
      .then((res) => res.json())
      .then((data) => setCategories(data))
  }, [])

  const handleAddTag = () => {
    if (tagInput && !tags.includes(tagInput)) {
      setTags([...tags, tagInput])
      setValue("tags", [...tags, tagInput])
      setTagInput("")
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
        <option>Tech</option>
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