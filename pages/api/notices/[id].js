import { prisma } from "../../../lib/prisma";

const VALID_CATEGORIES = ["Exam", "Event", "General"];
const VALID_PRIORITIES = ["Normal", "Urgent"];

export default async function handler(req, res) {
  const { id } = req.query;
  const noticeId = parseInt(id, 10);

  if (isNaN(noticeId)) {
    return res.status(400).json({ error: "Invalid notice id" });
  }

  if (req.method === "GET") {
    try {
      const notice = await prisma.notice.findUnique({ where: { id: noticeId } });
      if (!notice) return res.status(404).json({ error: "Notice not found" });
      return res.status(200).json(notice);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to fetch notice" });
    }
  }

  if (req.method === "PUT" || req.method === "PATCH") {
    const { title, body, category, priority, publishDate, image } = req.body || {};

    const errors = [];
    if (!title || !title.trim()) errors.push("Title is required.");
    if (!body || !body.trim()) errors.push("Body is required.");
    if (!VALID_CATEGORIES.includes(category)) errors.push("Category must be Exam, Event, or General.");
    if (!VALID_PRIORITIES.includes(priority)) errors.push("Priority must be Normal or Urgent.");

    const parsedDate = new Date(publishDate);
    if (!publishDate || isNaN(parsedDate.getTime())) errors.push("A valid publish date is required.");

    if (errors.length > 0) {
      return res.status(400).json({ error: errors.join(" ") });
    }

    try {
      const updated = await prisma.notice.update({
        where: { id: noticeId },
        data: {
          title: title.trim(),
          body: body.trim(),
          category,
          priority,
          publishDate: parsedDate,
          image: image || null,
        },
      });
      return res.status(200).json(updated);
    } catch (err) {
      if (err.code === "P2025") {
        return res.status(404).json({ error: "Notice not found" });
      }
      console.error(err);
      return res.status(500).json({ error: "Failed to update notice" });
    }
  }

  if (req.method === "DELETE") {
    try {
      await prisma.notice.delete({ where: { id: noticeId } });
      return res.status(200).json({ message: "Notice deleted" });
    } catch (err) {
      if (err.code === "P2025") {
        return res.status(404).json({ error: "Notice not found" });
      }
      console.error(err);
      return res.status(500).json({ error: "Failed to delete notice" });
    }
  }

  res.setHeader("Allow", ["GET", "PUT", "PATCH", "DELETE"]);
  return res.status(405).json({ error: `Method ${req.method} not allowed` });
}
