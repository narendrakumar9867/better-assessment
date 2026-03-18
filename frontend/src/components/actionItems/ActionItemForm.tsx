import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ActionItemFormData, actionItemSchema } from "@/schema/postmortemSchema";


interface Props {
  onSubmit: (data: ActionItemFormData) => Promise<void>;
  loading?: boolean;
}

export function ActionItemForm({ onSubmit, loading }: Props) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ActionItemFormData>({
    resolver: zodResolver(actionItemSchema),
  });

  const handleFormSubmit = async (data: ActionItemFormData) => {
    await onSubmit(data);
    reset();
  };

  const field = "block w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500";
  const err = "text-xs text-red-500 mt-1";

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="flex flex-col gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
      <h4 className="text-sm font-semibold text-gray-700">Add Action Item</h4>
      <input {...register("description")} className={field} placeholder="What needs to be done?" />
      {errors.description && <p className={err}>{errors.description.message}</p>}

      <div className="grid grid-cols-2 gap-3">
        <div>
          <input {...register("owner")} className={field} placeholder="Owner (team or person)" />
          {errors.owner && <p className={err}>{errors.owner.message}</p>}
        </div>
        <div>
          <input {...register("due_date")} type="date" className={field} />
          {errors.due_date && <p className={err}>{errors.due_date.message}</p>}
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 rounded text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "Adding..." : "Add Action Item"}
      </button>
    </form>
  );
}