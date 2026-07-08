import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import NoticeCard from "../components/NoticeCard";
import { prisma } from "../lib/prisma";

// This runs on the SERVER at request time, so the page always
// shows fresh data straight from the database (via Prisma).
export async function getServerSideProps() {
  const notices = await prisma.notice.findMany({
    orderBy: [{ priority: "desc" }, { publishDate: "desc" }],
  });

  return {
    props: {
      initialNotices: JSON.parse(JSON.stringify(notices)),
    },
  };
}

export default function Home({ initialNotices }) {
  const [notices, setNotices] = useState(initialNotices);
  const router = useRouter();

  const handleDeleted = (id) => {
    setNotices((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Notice Board</h1>
          <button
            onClick={() => router.push("/notices/new")}
            className="bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            + Add Notice
          </button>
        </div>

        {notices.length === 0 ? (
          <p className="text-gray-500 text-center py-20">No notices yet. Add your first one!</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {notices.map((notice) => (
              <NoticeCard key={notice.id} notice={notice} onDeleted={handleDeleted} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
