# Habito Living

React, TypeScript and Vite. Use Node.js 22.12 or newer in the Node 22 series.

- Install with `npm ci`.
- Start development with `npm run dev`.
- Type-check and build with `npm run build`.
- Check the production build with `npm run preview`.

## Azure Static Web Apps

Connect the main branch. Set the app location to `/`, the build command to
`npm run build`, and the output location to `dist`. Leave the API location
empty. Vite generates separate HTML entries for the homepage, privacy policy
and terms. All three use the same React application.
