import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { postmortemSchema, PostMortemFormData } from "@/schemas/postmortemSchema";

interface Props {
  incidentId: number;
  onSubmit: (data: PostMortemFormData) => Promise<void>;
  loading?: boolean;
}

export function PostMortemForm({ onSubmit, loading }: Props) {
  const { register, handleSubmit, formState: { errors } } = useForm<PostMortemFormData>({
    resolver: zodResolver(postmortemSchema),
  });

  const field = "block w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500";
  const label = "block text-sm font-medium text-gray-700 mb-1";
  const err = "text-xs text-red-500 mt-1";

  const textareaField = (name: keyof PostMortemFormData, placeholder: string) => (
    <div>
      <label className={label}>{name.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}</label>
      <textarea {...register(name)} rows={3} className={field} placeholder={placeholder} />
      {errors[name] && <p className={err}>{errors[name]?.message}</p>}
    </div>
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      {textareaField("what_happened", "Timeline of events — when did it start, what alerts fired, what steps were taken?")}
      {textareaField("root_cause", "What was the underlying technical cause?")}
      {textareaField("impact", "How many users affected? For how long? Revenue impact?")}
      {textareaField("resolution_steps", "What steps were taken to resolve it?")}
      {textareaField("lessons_learned", "What would prevent this from happening again?")}

      <button
        type="submit"
        disabled={loading}
        className="mt-2 bg-blue-600 text-white px-4 py-2 rounded font-medium text-sm hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "Saving..." : "Save Post-Mortem"}
      </button>
    </form>
  );
}