import { prisma } from "../../../lib/prisma";

const VALID_CATEGORIES = ["Exam", "Event", "General"];
const VALID_PRIORITIES = ["Normal", "Urgent"];

export default async function handler(req, res) {
  if (req.method === "GET") {
    try {
      // Urgent notices first (sorted in the DATABASE query, not in JS),
      // then newest publishDate first among the rest.
      const notices = await prisma.notice.findMany({
        orderBy: [{ priority: "desc" }, { publishDate: "desc" }],
      });
      // "desc" on priority works because "Urgent" > "Normal" alphabetically,
      // which conveniently puts Urgent first.
      return res.status(200).json(notices);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to fetch notices" });
    }
  }

  if (req.method === "POST") {
    const { title, body, category, priority, publishDate, image } = req.body || {};

    // ---- Server-side validation (required, even though the form also validates) ----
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
      const notice = await prisma.notice.create({
        data: {
          title: title.trim(),
          body: body.trim(),
          category,
          priority,
          publishDate: parsedDate,
          image: image || null,
        },
      });
      return res.status(201).json(notice);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to create notice" });
    }
  }

  res.setHeader("Allow", ["GET", "POST"]);
  return res.status(405).json({ error: `Method ${req.method} not allowed` });
}
