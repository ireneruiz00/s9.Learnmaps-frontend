import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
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

interface LearnMapFormProps {
  onSubmit: (data: LearnmapFormValues) => void;
  defaultValues?: LearnmapFormValues; // <-- para edición
  submitLabel?: string; // "Create" o "Save"
}

function LearnMapForm({ onSubmit, defaultValues, submitLabel = "Create" }: LearnMapFormProps) {
  const [categories, setCategories] = useState<{ _id: string; category: string }[]>([]);
  const [tagInput, setTagInput] = useState("");
  
  const { register, handleSubmit, setValue, watch, trigger, formState: { errors }, control } =
    useForm<LearnmapFormValues>({
      defaultValues: defaultValues || { visibility: "private", tags: [] }
    });

  const tags = watch("tags");

  useEffect(() => {
    if (defaultValues) {
      setValue("title", defaultValues.title);
      setValue("description", defaultValues.description || "");
      setValue("category", defaultValues.category);
      setValue("visibility", defaultValues.visibility);
      setValue("tags", defaultValues.tags || []);
    }
  }, [defaultValues, setValue]);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/categories`)
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(err => console.error("Error fetching categories:", err));
  }, []);

  const handleAddTag = () => {
    if (tagInput && !tags.includes(tagInput)) {
      setValue("tags", [...tags, tagInput]);
      trigger("tags");
      setTagInput("");
    }
  };

  const handleRemoveTag = (tag: string) => {
    setValue("tags", tags.filter(t => t !== tag));
    trigger("tags");
  };

  const onFormSubmit = (data: LearnmapFormValues) => onSubmit(data);

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
      {Object.keys(errors).length > 0 && (
        <div className="text-red-500 text-sm">
          {errors.title && <p>Title is required</p>}
          {errors.category && <p>Category is required</p>}
        </div>
      )}

      <Input label="Title" {...register("title", { required: true })} placeholder="Ej. Frontend Learnmap" />

      <Controller
        name="category"
        control={control}
        rules={{ required: true }}
        render={({ field }) => (
          <Select label="Categoría" {...field}>
            <option value="">Select a category</option>
            {categories.map(c => (
              <option key={c._id} value={c._id}>{c.category}</option>
            ))}
          </Select>
        )}
      />

      <Input label="Description (optional)" {...register("description")} placeholder="Brief description" />

      <div>
        <label className="block text-sm font-medium">Tags</label>
        <div className="flex gap-2 mt-1">
          <input type="text" value={tagInput} onChange={e => setTagInput(e.target.value)} className="border rounded p-2 flex-1" />
          <Button type="button" onClick={handleAddTag}>Add</Button>
        </div>
        <div className="flex flex-wrap gap-2 mt-2">
          {tags.map((tag, i) => (
            <span key={i} className="bg-gray-200 px-2 py-1 rounded-full text-sm flex items-center gap-1">
              {tag} <button type="button" onClick={() => handleRemoveTag(tag)}>×</button>
            </span>
          ))}
        </div>
      </div>

      <Select label="Visibility" {...register("visibility")}>
        <option value="private">Private</option>
        <option value="public">Public</option>
      </Select>

      <Button type="submit">{submitLabel}</Button>
    </form>
  );
}

export default LearnMapForm;