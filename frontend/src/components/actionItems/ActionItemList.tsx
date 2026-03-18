import { ActionItem } from "@/types/actionItem";

interface Props {
  items: ActionItem[];
  onComplete: (id: number) => void;
  onDelete: (id: number) => void;
}

export function ActionItemList({ items, onComplete, onDelete }: Props) {
  if (items.length === 0) {
    return <p className="text-sm text-gray-400 py-2">No action items yet.</p>;
  }

  return (
    <ul className="flex flex-col gap-2">
      {items.map((item) => (
        <li
          key={item.id}
          className={`flex items-start justify-between gap-3 p-3 rounded-lg border text-sm
            ${item.is_completed ? "bg-green-50 border-green-200" : "bg-white border-gray-200"}`}
        >
          <div className="flex-1">
            <p className={`font-medium ${item.is_completed ? "line-through text-gray-400" : "text-gray-800"}`}>
              {item.description}
            </p>
            <p className="text-xs text-gray-500 mt-0.5">
              Owner: {item.owner} · Due: {item.due_date}
            </p>
          </div>
          <div className="flex gap-2 shrink-0">
            {!item.is_completed && (
              <button
                onClick={() => onComplete(item.id)}
                className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded hover:bg-green-200"
              >
                ✓ Done
              </button>
            )}
            <button
              onClick={() => onDelete(item.id)}
              className="text-xs bg-red-50 text-red-500 px-2 py-1 rounded hover:bg-red-100"
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}