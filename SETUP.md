# Step-by-Step: Run This Project in VS Code

## 0. Prerequisites (install once)
1. **Node.js** (v18 or newer) — https://nodejs.org
2. **MongoDB** — either:
   - Install MongoDB Community Server locally: https://www.mongodb.com/try/download/community, or
   - Use a free cloud database at https://www.mongodb.com/cloud/atlas (get a connection string)
3. **VS Code** — https://code.visualstudio.com

## 1. Open the project
1. Unzip `food-awareness.zip` anywhere on your computer.
2. Open VS Code → File → Open Folder... → select the unzipped `food-awareness` folder.
3. Open a terminal in VS Code: Terminal → New Terminal.

## 2. Set up the Backend
```bash
cd backend
npm install
cp .env.example .env
```
Open the new `backend/.env` file and set:
- `MONGO_URI` — your local Mongo URL (default `mongodb://127.0.0.1:27017/food-awareness` works
  if MongoDB is running locally) or your Atlas connection string
- `JWT_SECRET` — replace with any long random string

Seed demo data (admin, advisers, food items, and the 4 content pages):
```bash
npm run seed
```
You should see a "Seed complete!" message with demo login credentials.

Start the backend:
```bash
npm run dev
```
It should print: `Server running on http://localhost:5000`
Leave this terminal running.

## 3. Set up the Frontend
Open a **second** terminal (Terminal → Split Terminal, or New Terminal):
```bash
cd frontend
npm install
cp .env.example .env
```
The defaults in `frontend/.env` already point to `http://localhost:5000/api` — no changes
needed if you're running everything locally.

Start the frontend:
```bash
npm run dev
```
It should print a local URL, typically `http://localhost:5173`

## 4. Open the app
Visit **http://localhost:5173** in your browser.

Try logging in with the demo accounts (see README.md), or register a new user account and
click **Get Free Consultation** to try the full flow:
register → login → fill consultation form → submit → (as admin) assign an adviser →
(as user) see the adviser on your dashboard.

## 5. Common issues
- **"MongoDB connection failed"** → make sure MongoDB is running locally (`mongod`), or that
  your Atlas connection string in `backend/.env` is correct and your IP is allow-listed on Atlas.
- **CORS errors in the browser console** → make sure `CLIENT_URL` in `backend/.env` matches the
  URL the frontend is actually running on (default `http://localhost:5173`).
- **Login says "Invalid email or password"** → re-run `npm run seed` in the backend folder to
  recreate the demo accounts.
- **Images not loading** → the seed data links to Unsplash images and needs an internet
  connection; food items you add yourself through Admin → Food Management can use uploaded
  images instead.

## 6. New: 50 Foods, 8-Topic Pages & Safer Images
- `npm run seed` now creates **50 food items** across all 9 categories (Fruits, Vegetables,
  Grains, Protein, Dairy, Nuts & Seeds, Beverages, Healthy Snacks, Foods to Limit) — browse
  them all on the public `/foods` page.
- Each of the 4 educational pages (Food Safety, Nutrition Guide, Label Reading, Food Waste
  Reduction) now has **8 topics** instead of 4.
- Every image now has a **built-in fallback**: if any specific image link ever fails to load
  for any reason, the app shows a clean placeholder instead of a broken-image icon — nothing
  ever looks broken. If you'd like to swap any specific food's photo, log in as Admin →
  Manage Foods → Edit → upload your own image.

## 7. New: Real-time Chat & Admin Food Management
No extra setup needed — same `npm run dev` on both sides. Once the app is running:

- **Chat**: Login as **User** → once an adviser is assigned, a chat box appears at the
  bottom of the User Dashboard. Login as **Adviser** (in another browser or incognito
  window) → click **"Open Chat"** next to any assigned user's row. Messages sent from
  either side appear instantly on both screens (Socket.IO) and are saved in MongoDB.
- **Food Management**: Login as **Admin** → click **"Manage Foods"** button on the Admin
  Dashboard → **"Add Food"** to create a new item (upload an image from your computer,
  jpg/jpeg/png/webp) or click **Edit**/**Delete** on any existing item. Changes show up
  immediately on the public `/foods` page.

## 8. New: Recommendations, Users, Profile, Unread Badges
- **Admin -> Consultation Requests**: change the status (Pending / Under Review / Assigned / In Progress /
  Completed / Rejected), filter by status, use pagination, and click **View** to read the full form.
- **Adviser -> "Details & Recommend"**: see the user's full details, set status (In Progress / Completed) and
  save **Recommended Foods / Foods to Limit / Healthy Alternatives / Notes**. The user sees them on their dashboard.
  Medical-sounding words ("cure", "diagnose", "prescribe", "guaranteed"...) are blocked on purpose.
- **Admin -> Manage Users** (`/admin/users`): list, search, edit, delete users and advisers, add advisers,
  reset an adviser's password.
- **Profile** (`/profile`, all roles): change name / email / phone and your own password - no need to
  re-run `npm run seed` to change an admin or adviser login any more.
- **Unread badge**: a red counter on the navbar Dashboard link, the user's "Unread Messages" card and the
  adviser's "Open Chat" buttons. It clears when the chat is opened.
- **Chat is now secured**: the socket needs your login token, only the user / assigned adviser can join a
  consultation chat, and the server decides who the sender and receiver are.

## 9. Production note
The seeded admin/adviser/user accounts and passwords in this project are for **development
only**. Change all passwords, set a strong random `JWT_SECRET`, and use a properly secured
MongoDB instance before deploying anywhere public.
