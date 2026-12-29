# Diamond Club Vacations: admin dashboard

The office team's dashboard for the Diamond Club Vacations website: guest requests, Passover reservations, Shabbat and GKDE bookings, member logins, and everything the website shows.

**State:** design ready. Guests, bookings, reservations and logins are invented sample data, sign-in is not connected, and a change is lost on reload.

## Run it

```
npm install
copy .env.example .env
npm run dev
```

Open the address that the command prints. `npm run build` checks the types and writes the site to `dist`.

## Where things are

| Folder | Content |
|---|---|
| `src/pages` | One folder per page |
| `src/Components/Dashboard` | Windows and parts of each page. `Shared` has the common ones |
| `src/Components/ui/CustomUi` | The template's shared components |
| `src/Components/Dashboard/Content` | The add, edit and delete system of the website lists. Fields per list: `collections.ts` |
| `src/redux/features` | API calls, ready for the backend |
| `src/data/site` | The website's content on 2026-12-27 |
| `src/data/sample` | Invented guests. Delete when the API is connected |
| `src/Routes/admin.route.tsx` | Pages and menu |

Everything that starts with `VITE_` in `.env` is visible in the browser. Do not put secrets there.
