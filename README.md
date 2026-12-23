# AICSM Web App

React website with a Node.js API and a PostgreSQL database.

## Run on your computer

Install Node.js 22.12 or newer, open a terminal in this folder, then:

    npm install
    npm run dev

Open http://localhost:5173

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Website and API for development |
| `npm run enquiries` | Shows the last 50 franchise and student enquiries (stop the app first) |
| `npm test` | Tests the enquiry API |
| `npm run build` | Prepares the website for the live server |
| `npm start` | Runs the built website and API on http://localhost:5000 |

## Folders

| Folder | Content |
|---|---|
| `client/src/pages` | One file per page: Home, About, Study Centre, Courses, course types, Course Details, Insurance, the Interact menu pages, Media, News, Downloads, Contact, Franchise |
| `client/src/components` | Shared parts: header, footer, menu, form |
| `client/src/data` | Text, links and lists. Change content here |
| `client/tailwind.config.js` | Colors, fonts and spacing |
| `client/public/images` | Photos and logos |
| `client/public/files` | PDF files of the Downloads page. Replace them when the courses or franchise rules change |
| `server/src` | API and database |
| `server/data` | Local database, created automatically |

## Update the study center list

Replace `server/centers.csv` and start the app again. The first row must have `code,name,city,state`. Excel can save this file with Save As, CSV UTF-8. Other columns are ignored.

## Add a page

1. Create the page in `client/src/pages`.
2. Add its route in `client/src/App.jsx`.
3. Add its title in `client/src/data/pages.js`.
4. Change its link in `client/src/data/links.js`.

## Live server

Copy `server/.env.example` to `server/.env` and set `NODE_ENV=production` and `DATABASE_URL`.
Set `TRUST_PROXY=1` behind Nginx or a cloud load balancer. Then run `npm install`, `npm run build` and `npm start`.
