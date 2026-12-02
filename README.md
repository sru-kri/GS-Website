# GREENSPHERE — React multi-tab college club website

A responsive React website with separate tab-style views inspired by the supplied Green Horizon reference.

## Tabs
Home, Events, About, Our Mission, Objective, Vision, Gallery, Our Team, and Get Involved.

The header remains visible while browsing. Clicking a tab switches to a dedicated page view (not just an anchor scroll) and resets the page to the top. Mobile layouts use a collapsible navigation menu.

## Run locally
Requires Node.js 18+.

```bash
npm install
npm run dev
```

For a production build:

```bash
npm run build
npm run preview
```

## Before publishing
- Replace example team members, event dates, contact details, and sample stats with official club information.
- The join form is a front-end demo and does not save submissions. Connect it to an API or form service.
- Images are loaded from Unsplash and require an internet connection.
