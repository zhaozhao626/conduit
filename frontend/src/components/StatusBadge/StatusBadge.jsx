import { Link } from "react-router-dom";

function StatusBadge({ status }) {
  if (status !== "draft") return null;

  return (
    <span className="status-badge status-badge-draft">
      Draft
    </span>
  );
}

export default StatusBadge;