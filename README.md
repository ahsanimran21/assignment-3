# Assignment 3 - Contacts Home Page

A responsive contacts dashboard built with React, HTML, CSS and JavaScript, with Supabase as the database option.

**Live website:** https://ahsanimran21.github.io/assignment-3/

## Features
- Sidebar menu, top bar and a grid of contact cards
- Search contacts by name, location or phone
- Add a contact, view a profile and delete a contact
- Works on desktop and mobile

Only the Contacts page is built. The other menu items show a "coming soon" message.

## How to run
1. Install Node.js LTS from https://nodejs.org
2. Open a terminal in this folder and run `npm install`
3. Run `npm run dev` and open http://localhost:5173

On Windows you can double-click `start-website.cmd` instead of steps 2 and 3. Opening `index.html` directly does not work, because React needs a server.

## Database (Supabase)
Without a `.env` file the app shows demo contacts and saves changes in the browser (localStorage). To use Supabase:
1. Create a project at https://supabase.com
2. Run `supabase/schema.sql` in the SQL Editor
3. Copy `.env.example` to `.env` and add the Project URL and publishable key (never the secret key)
4. Start the app again

The rules in `schema.sql` are for a demo: anyone with the app can read, add and delete contacts.

## Project structure
- `src/App.jsx` - main page
- `src/components/` - sidebar, contact card, avatar, modal and form
- `src/lib/contactsApi.js` - reads and saves contacts (Supabase or localStorage)
- `src/index.css` - all styles
- `supabase/schema.sql` - database table and rules
