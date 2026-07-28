# Roultly — AI Carpool Matching App (Prototype)

A clickable React prototype of the Roultly carpool-matching app, matching the Figma flow:
role selection → sign-up → face verification → welcome → main app (search / post / schedule / CO₂ impact).

## Run it in VS Code

1. Open this folder in VS Code.
2. Open a terminal (`` Ctrl+` ``) and install dependencies:
   ```bash
   npm install
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```
4. Open the printed URL (usually `http://localhost:5173`) in your browser.

## Project structure

```
src/
  components/       Shared UI: Logo, TopHeader (stats bar), BottomNav
  screens/
    RoleSelect.jsx     Step 1 — driver/passenger
    PersonalInfo.jsx   Step 2 — name/phone/age/gender
    PhotoVerify.jsx    Step 3 — face photo capture (mocked)
    Welcome.jsx        Step 4 — confirmation summary
    SearchRoute.jsx    Main "ค้นหา" tab — route search + popular routes
    SearchResults.jsx  Ranked matches, sortable, expandable booking card
    PostRide.jsx       "ประกาศ" tab — post a ride as driver or passenger
    Schedule.jsx       "ปฏิทิน" tab — regular pairs + monthly calendar
    ImpactCO2.jsx      "CO₂" tab — savings, chart, achievements
  data/mockData.js   All mock data (routes, drivers, stats, calendar, CO2)
  App.jsx            Flow/state orchestration (onboarding -> main tab shell)
```

All data is mocked in `src/data/mockData.js` — swap in real API calls whenever you're ready to connect a backend.

## Notes

- Built with React + Vite + Tailwind CSS (no router — screens are swapped via component state, easy to prototype/extend).
- Icons from `lucide-react`.
- Thai font: Noto Sans Thai / Noto Serif Thai (loaded from Google Fonts in `index.html`).
- Colors/tokens live in `tailwind.config.js` under the `forest` palette.
