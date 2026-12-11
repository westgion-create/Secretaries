# Wise & Skilled Scribes: Administration Check

A quiz for FECA Nigeria general secretaries, assistant general secretaries and zonal secretaries.
Results are saved automatically and shown on a password-protected staff dashboard.
There is no Supabase or Firebase: it uses Netlify's built-in storage (Netlify Blobs).

## Files
- `public/index.html`      the quiz people take (share this link)
- `public/staff.html`      the staff dashboard (password protected)
- `public/questions.js`    the 11 areas and 33 questions (edit here)
- `public/config.js`       offices, zones and regions (edit here, e.g. to add a zone)
- `public/groups.js`       the rules for forming growth groups
- `netlify/functions/`     `submit.js` saves a result, `staff.js` serves the dashboard

## Set up (about 15 minutes)
1. Create a new GitHub repository and upload everything in this folder, keeping the folder structure.
2. In Netlify: Add new site, Import an existing project, choose that repository. Leave the build settings alone (netlify.toml sets them).
3. In Site configuration, Environment variables, add `STAFF_PASSWORD` with a strong password only the leaders know. If you add it after the first deploy, trigger a new deploy.
4. Open `your-site.netlify.app/`, take the quiz with your own details, then open `your-site.netlify.app/staff.html`, log in, and check your result appears.
5. Share the quiz link (not the staff link) with the secretaries.

## Using the dashboard
- Filter by region, zone or office, or search by name, chapter or WhatsApp number.
- Click a name to see their details, Wise and Skilled scores, all 11 areas, and each question they missed. There is a WhatsApp link to message them.
- When most results are in, press Form groups. Open a person to move them to another group. Groups are saved.
- Copy all groups gives a text list you can paste into WhatsApp. Export CSV downloads everything for Excel.
- Someone who retakes the quiz with the same WhatsApp number replaces their earlier result. (0801... and +234801... count as the same number.)

## How groups are formed
The number of groups is set for up to 200 people (about 22 groups of 8 to 10). If more than 200 take the quiz, the extra people are added to existing groups, which then hold 11 or 12, before any new group is made. Each group has one focus area: about 8 learners whose weakest area it is, plus 2 peer guides who scored well in it. Members are mixed: the system avoids two people from the same chapter and tries to avoid two from the same zone, as far as the numbers allow.

## Editing later
- Questions or areas: `public/questions.js`. Each area must keep exactly 3 questions, and `WISE` is how many areas belong to Wise.
- Zones: `public/config.js`. The region is filled in from the zone automatically.
- To clear test entries, delete the site's Blobs store in Netlify (Site, Blobs), or use a recognisable test number.
