# Contractor Advisory Services (CAS) Landing Page

Landing page for **ServiceTitan Contractor Advisory Services**: who we are, what we do, offerings, and links to CAS tools and apps.

## Run locally

```bash
npm start
```

Then open [http://localhost:3000](http://localhost:3000).

## Deploy on Railway

1. Push this folder to a Git repo (or connect Railway to the repo).
2. In Railway, create a new project and add a service from the repo.
3. Set **Build Command** to empty (or `npm install` if you want to install serve).
4. Set **Start Command** to: `npx serve -s . -l $PORT` (Railway sets `PORT`; locally `npm start` uses 3000).
5. Deploy. Railway will assign a URL (e.g. `cas-landing.up.railway.app`).

## Updating tool links

When your apps (Inventory Audits, Deferred Revenue Audits, Membership Review, Account Audits, etc.) are deployed, edit `index.html` and replace the `href="#"` on each `.tool-card` with the app URL, and remove the `data-coming-soon` attribute if you use it.

Example:

```html
<a href="https://inventory-audits.up.railway.app" class="tool-card">Inventory Audits</a>
```

## Content sources

- CAS mission and scope (internal docs)
- [CAS Confluence overview](https://servicetitan.atlassian.net/wiki/spaces/CAS/overview)
- [CAS Team page](https://servicetitan.atlassian.net/wiki/spaces/~91715335/pages/2007761555/Contractor+Advisory+Services+Team)
- [Training one-pager](https://servicetitan.atlassian.net/wiki/pages/viewpageattachments.action?pageId=3012919488)
- [ServiceTitan brand colors](https://brand.servicetitan.com/core-product/colors)
