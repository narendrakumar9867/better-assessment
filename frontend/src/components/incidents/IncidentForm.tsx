import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { incidentSchema, IncidentFormData } from "@/schemas/incidentSchema";

interface Props {
  onSubmit: (data: IncidentFormData) => Promise<void>;
  loading?: boolean;
}

export function IncidentForm({ onSubmit, loading }: Props) {
  const { register, handleSubmit, formState: { errors } } = useForm<IncidentFormData>({
    resolver: zodResolver(incidentSchema),
  });

  const field = "block w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500";
  const label = "block text-sm font-medium text-gray-700 mb-1";
  const err = "text-xs text-red-500 mt-1";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <div>
        <label className={label}>Title</label>
        <input {...register("title")} className={field} placeholder="Short description of what broke" />
        {errors.title && <p className={err}>{errors.title.message}</p>}
      </div>

      <div>
        <label className={label}>Description</label>
        <textarea {...register("description")} rows={3} className={field} placeholder="Full description with context, timeline, etc." />
        {errors.description && <p className={err}>{errors.description.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={label}>Severity</label>
          <select {...register("severity")} className={field}>
            <option value="">Select severity</option>
            <option value="P0">P0 — Critical</option>
            <option value="P1">P1 — High</option>
            <option value="P2">P2 — Medium</option>
            <option value="P3">P3 — Low</option>
          </select>
          {errors.severity && <p className={err}>{errors.severity.message}</p>}
        </div>

        <div>
          <label className={label}>Affected Service</label>
          <input {...register("affected_service")} className={field} placeholder="e.g. payments-api" />
          {errors.affected_service && <p className={err}>{errors.affected_service.message}</p>}
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-2 bg-blue-600 text-white px-4 py-2 rounded font-medium text-sm hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "Creating..." : "Create Incident"}
      </button>
    </form>
  );
}