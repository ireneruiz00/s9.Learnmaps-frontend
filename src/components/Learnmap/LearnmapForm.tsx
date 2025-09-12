import { useForm } from "react-hook-form";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select"

export type LearnmapFormValues = {
  title: string;
  category: string;
  description?: string;
  visibility: "public" | "private";
}

//popup
function LearnMapForm({ onSubmit }: { onSubmit: (data: LearnmapFormValues) => void }) {
  const { register, handleSubmit } = useForm<LearnmapFormValues>({
    defaultValues: {
      visibility: "private",
    },
  })
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Título"
        {...register("title", { required: true })}
        placeholder="Ej. Frontend Learnmap"
      />

      <Select label="Categoría" {...register("category", { required: true })}>
        <option value="">Selecciona una categoría</option>
        <option value="frontend">Frontend</option>
        <option value="backend">Backend</option>
        <option value="fullstack">Fullstack</option>
      </Select>

      <Input
        label="Descripción (opcional)"
        {...register("description")}
        placeholder="Breve descripción del learnmap"
      />

      <Select label="Visibilidad" {...register("visibility")}>
        <option value="private">Privado</option>
        <option value="public">Público</option>
      </Select>

      <Button type="submit">Crear Learnmap</Button>
    </form>
    //title input
    //Category select
    //Description (optional)
    //Visibility (public or private)
  )
}

export default LearnMapForm