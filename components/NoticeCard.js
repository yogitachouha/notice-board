import { useState } from "react";
import { useRouter } from "next/router";

const CATEGORY_COLORS = {
  Exam: "bg-purple-100 text-purple-700",
  Event: "bg-blue-100 text-blue-700",
  General: "bg-gray-100 text-gray-700",
};

export default function NoticeCard({ notice, onDeleted }) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      const res = await fetch(`/api/notices/${notice.id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete");
      onDeleted(notice.id);
    } catch (err) {
      alert("Could not delete notice. Please try again.");
    } finally {
      setDeleting(false);
      setConfirming(false);
    }
  };

  const formattedDate = new Date(notice.publishDate).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex flex-col gap-3 relative">
      {notice.priority === "Urgent" && (
        <span className="absolute top-4 right-4 bg-red-600 text-white text-xs font-semibold px-2 py-1 rounded-full">
          Urgent
        </span>
      )}

      {notice.image && (
        <img
          src={notice.image}
          alt={notice.title}
          className="w-full h-40 object-cover rounded-lg"
        />
      )}

      <div className="flex items-center gap-2">
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${CATEGORY_COLORS[notice.category] || CATEGORY_COLORS.General}`}>
          {notice.category}
        </span>
        <span className="text-xs text-gray-400">{formattedDate}</span>
      </div>

      <h3 className="text-lg font-semibold text-gray-900 pr-16">{notice.title}</h3>
      <p className="text-gray-600 text-sm line-clamp-3">{notice.body}</p>

      <div className="flex gap-2 mt-2">
        <button
          onClick={() => router.push(`/notices/${notice.id}/edit`)}
          className="flex-1 text-sm font-medium text-blue-600 border border-blue-200 rounded-lg py-2 hover:bg-blue-50 transition"
        >
          Edit
        </button>

        {!confirming ? (
          <button
            onClick={() => setConfirming(true)}
            className="flex-1 text-sm font-medium text-red-600 border border-red-200 rounded-lg py-2 hover:bg-red-50 transition"
          >
            Delete
          </button>
        ) : (
          <div className="flex-1 flex gap-1">
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="flex-1 text-sm font-medium text-white bg-red-600 rounded-lg py-2 hover:bg-red-700 transition disabled:opacity-50"
            >
              {deleting ? "..." : "Confirm"}
            </button>
            <button
              onClick={() => setConfirming(false)}
              className="flex-1 text-sm font-medium text-gray-600 border border-gray-200 rounded-lg py-2 hover:bg-gray-50 transition"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
