type Status = "IDEA" | "SCRIPTING" | "FILMING" | "EDITING" | "POSTED";

type IdeaStatusBadgeProps = {
  status: Status;
};

const STATUS_STYLES: Record<Status, string> = {
  IDEA: "bg-blue-100 text-blue-700",
  SCRIPTING: "bg-purple-100 text-purple-700",
  FILMING: "bg-orange-100 text-orange-700",
  EDITING: "bg-yellow-100 text-yellow-700",
  POSTED: "bg-green-100 text-green-700",
};

const STATUS_LABELS: Record<Status, string> = {
  IDEA: "Idea",
  SCRIPTING: "Scripting",
  FILMING: "Filming",
  EDITING: "Editing",
  POSTED: "Posted",
};

export default function IdeaStatusBadge({ status }: IdeaStatusBadgeProps) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${STATUS_STYLES[status]}`}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}
