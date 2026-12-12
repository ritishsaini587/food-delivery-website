# Backend removed — how the site works now

The `backend` folder has been deleted. `frontend` and `admin` no longer make
any network/API calls — everything runs in the browser using `localStorage`.
The old "How To Run Project.pdf" still describes the 3-server setup and can
be ignored; you only need to run `frontend` (and optionally `admin`).

## What changed

**frontend** (the customer site)
- The menu (`food_list`) now comes straight from the bundled `src/assets/assets.js`
  instead of being fetched from `/api/food/list`.
- Cart contents are saved to `localStorage` so they survive a page refresh.
- Sign up / Login is simulated: accounts are stored in `localStorage` under
  the `users` key, and password checks happen client-side. This is fine for
  a demo but is **not secure** — don't reuse real passwords.
- Placing an order (COD only — Stripe was removed since it needs a real
  backend) saves the order to `localStorage` under the `orders` key, and
  "My Orders" reads it back for the signed-in email. The `/verify` route
  (Stripe payment callback) was removed since there's no payment gateway.

**admin**
- "Add Items" saves new items (with the image converted to a base64 data
  URL) to the admin app's own `localStorage`.
- "List Items" / "Orders" read from that same local storage.

## Important limitation

`frontend` and `admin` are two separate Vite apps. Browsers isolate
`localStorage` per origin (protocol + host + port), so even running both
locally (e.g. `:5173` and `:5174`), **they do not share data** — items you
add in `admin` won't show up on the customer site, and orders placed on the
customer site won't show up in `admin`. This is a direct consequence of
removing the backend, which used to be the shared database between them.
If you need them to stay in sync, you'll need to bring back some kind of
shared backend/database.

## How to run

```bash
cd frontend
npm install
npm run dev

# optional, separate terminal
cd admin
npm install
npm run dev
```
