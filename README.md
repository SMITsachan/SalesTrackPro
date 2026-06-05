<<<<<<< HEAD
# SalesTrack Pro

Gamified sales employee tracking app (vanilla HTML/CSS/JS).

## Project structure

```
SalesTrackPro/
├── index.html              # Login page
├── admin.html              # Admin / HR portal
├── employee.html           # Employee portal
├── css/
│   ├── variables.css       # Theme tokens & fonts
│   ├── base.css            # Reset, typography
│   ├── layout.css          # App shell, sidebar, pages
│   ├── components.css      # Cards, tables, buttons, etc.
│   ├── login.css           # Login page only
│   ├── admin.css           # Admin-only styles
│   └── employee.css        # Employee-only styles
└── js/
    ├── core/               # Shared data layer (ST namespace)
    │   ├── storage.js
    │   ├── defaults.js
    │   ├── data.js
    │   ├── auth.js
    │   ├── business.js
    │   └── seed.js
    ├── shared/
    │   └── ui-helpers.js
    ├── pages/
    │   └── login.js
    ├── admin/              # One file per admin feature
    └── employee/           # One file per employee feature
```

## Run locally

Open `index.html` in a browser, or serve the folder with any static server:

```bash
npx serve .
```

## Demo logins

| Role     | Email              | Password  |
|----------|--------------------|-----------|
| Admin    | admin@sales.com    | admin123  |
| Employee | rahul@sales.com    | emp123    |

Data is stored in `localStorage` under keys prefixed with `st_`.
=======
# SalesTrackPro
>>>>>>> 9a73bee340cd31a60ebfc288d5506228542a4388
