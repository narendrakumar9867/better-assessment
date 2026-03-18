import { PostMortem } from "@/types/postmortem";
import { formatDate } from "@/utils/formatDate";

interface Props {
  postmortem: PostMortem;
}

function Section({ title, content }: { title: string; content: string }) {
  return (
    <div className="mb-4">
      <h4 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-1">{title}</h4>
      <p className="text-sm text-gray-800 whitespace-pre-wrap bg-gray-50 rounded p-3 border border-gray-100">{content}</p>
    </div>
  );
}

export function PostMortemView({ postmortem }: Props) {
  return (
    <div>
      <p className="text-xs text-gray-400 mb-4">Written {formatDate(postmortem.created_at)}</p>
      <Section title="What Happened" content={postmortem.what_happened} />
      <Section title="Root Cause" content={postmortem.root_cause} />
      <Section title="Impact" content={postmortem.impact} />
      <Section title="Resolution Steps" content={postmortem.resolution_steps} />
      <Section title="Lessons Learned" content={postmortem.lessons_learned} />
    </div>
  );
}