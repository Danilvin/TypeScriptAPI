import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { EventSchema } from "./types";
import { createEvent } from "./api";

type FormData = {
  eventType: string;
  eventDate: string;
  title: string;
  image: string;
  link: string;
};

export default function AdminForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(EventSchema.omit({ id: true })),
  });

  const onSubmit = async (data: FormData) => {
    try {
      await createEvent(data);
      alert("Создано!");
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <input {...register("eventType")} placeholder="Тип" />
      <input {...register("eventDate")} placeholder="Дата" />
      <input {...register("title")} placeholder="Название" />
      <input {...register("image")} placeholder="URL картинки" />
      <input {...register("link")} placeholder="Ссылка" />

      <button type="submit">Создать</button>

      {errors.title && <p>Ошибка в названии</p>}
    </form>
  );
}