# Notice Board

A simple Notice Board app built with Next.js (Pages Router), Prisma, and a hosted MySQL database. Supports full create, read, update, and delete of notices, with Urgent notices always sorted to the top.

## Tech Stack
- **Framework:** Next.js (Pages Router)
- **Database access:** Prisma
- **Database:** TiDB Cloud (free, MySQL-compatible)
- **Hosting:** Vercel (free Hobby tier)
- **Styling:** Tailwind CSS

## How to run locally

1. Clone the repo and install dependencies:
   ```
   git clone <your-repo-url>
   cd notice-board
   npm install
   ```

2. Create a `.env` file in the root (copy `.env.example`) and add your database connection string:
   ```
   DATABASE_URL="mysql://username:password@host:4000/notice_board?sslaccept=strict"
   ```

3. Push the Prisma schema to your database:
   ```
   npx prisma db push
   ```

4. Run the development server:
   ```
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## One thing I would improve with more time

I would add image upload support (currently the image field only accepts a URL) using a service like Cloudinary, so users can upload a file directly instead of pasting a link. I would also add pagination and a search/filter bar for the notices list once the number of notices grows large.

## Where and how AI was used

I used Claude (Anthropic) to help scaffold the initial Next.js project structure, write the Prisma schema, and generate the API routes (`pages/api/notices/index.js` and `pages/api/notices/[id].js`) with server-side validation. I reviewed, tested, and adjusted the generated code myself, including verifying the Urgent-first Prisma `orderBy` logic and the delete-confirmation flow, before finalizing it.
