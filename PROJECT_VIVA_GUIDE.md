# Food Delivery App — Project Upgrade & Viva Guide

## What was added for Project Evaluation-III

1. **Search:** type part of a dish name to find matching food.
2. **Category filter:** choose a menu category and see only those dishes.
3. **Sort:** arrange food by price (low to high / high to low) or name.
4. **Public REST API:** the home page fetches recipe inspiration from `https://dummyjson.com/recipes`.
5. **API states:** users see loading, error, empty and success states. Refresh / Try again repeats the request.
6. **Cart persistence:** cart data is read from and written to browser `localStorage`, so a refresh does not clear it.
7. **Memoization:** `useMemo` avoids filtering/sorting again when the input values have not changed.
8. **Tests:** Node's built-in test runner checks category filtering, search, sorting and empty results.

## Run the project

Open a terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the URL printed by Vite (normally `http://localhost:5173`).

Run tests:

```bash
npm test
```

Create a production build:

```bash
npm run build
```

The optional admin app is a separate Vite project. Run it in another terminal with `cd admin`, `npm install`, and `npm run dev`.

## Viva explanation (learn this in your own words)

- **What is React?** A JavaScript library used to build user interfaces with reusable components.
- **What is a component?** A reusable part of the UI. Examples here are `FoodDisplay`, `FoodItem`, `Navbar` and `LiveRecipes`.
- **What is JSX?** JavaScript syntax that lets us write HTML-like UI inside React.
- **What is useState?** A hook that stores component data and re-renders the component when the data changes. Search text and sort order use it.
- **What is useEffect?** A hook for side effects. `LiveRecipes` uses it to call the API when the component loads.
- **What is fetch?** A browser function that sends an HTTP request. The API returns JSON, which is converted into recipe cards.
- **What is async/await?** A readable way to wait for asynchronous work such as an API request.
- **Why try/catch/finally?** `try` handles a successful request, `catch` handles an error, and `finally` stops the loading state in both cases.
- **What is useMemo?** It remembers a calculated value and recalculates it only when dependencies change. Here it avoids unnecessary filtering and sorting.
- **What is useCallback?** It remembers a function between renders. Here it keeps the API loading function stable for `useEffect`.
- **What is localStorage?** Browser storage that keeps small string values after a page refresh. We use JSON stringify/parse for cart data.
- **What is React Router?** It displays different pages based on the URL. Existing routes include `/`, `/cart`, `/order` and `/myorders`.
- **What is a REST API?** A way for an application to request data from a server using HTTP.
- **What is testing?** Checking expected behaviour with known inputs. Run `npm test` to execute the four helper-function tests.

## Important existing project limitation

The supplied project has no backend. Login/accounts and orders are simulated with browser `localStorage`; the customer app and admin app have separate browser origins and do not share data. Do not claim this is secure authentication, real payment processing, or a shared live admin database. A real production system needs a backend and database.

## Before submission

- Run `npm install`, `npm test`, and `npm run build` inside `frontend`.
- Test the search, category filter, sorting, cart refresh, and recipe API in the browser.
- Create and push your own GitHub commits.
- Deploy the frontend (for example, on Netlify or Vercel) and verify the deployed link.
- Be prepared to explain every feature and show your own contribution. The university notice says submitting AI-generated work without significant personal contribution can receive zero.
