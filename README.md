# IndexHelm

IndexHelm is a static directory of open-source and commercial AI software, grouped into categories, plus short guides, alternative pages, comparisons, and "best for" collections. After you build it, the site is a folder of plain files. There is no server to run and no accounts. The pages load Cloudflare Web Analytics, which sets no cookies and does not track you across sites.

The facts live in one file: `src/data/tools.json`. The pages are generated from that file. If a fact was not found, the file says `unknown` and the site says unknown. It does not guess.

The site is live at [https://index.helmhubtools.com](https://index.helmhubtools.com). Requests to `https://indexhelm.pages.dev` redirect there. Nothing in this repository deploys it.

## Update a tool

1. Open `src/data/tools.json`.
2. Find the tool by its `id` (for example `ollama`).
3. Change the fields. Use `unknown` when you did not find the fact. Do not fill a gap from memory.
4. Set `date_verified` to the day you checked, as `YYYY-MM-DD`.
5. Put the pages you actually opened in `source_urls`.
6. Save, then build (see below).

What the values mean:

| Field | Allowed values |
| --- | --- |
| `free_to_use` | `yes`, `no`, `unknown` |
| `self_hostable` | `yes`, `no`, `unknown` |
| `paid_hosted` | `yes`, `no`, `unknown` |
| `offering` | `open-source`, `open-core`, `commercial` |
| `free_tier` | `yes`, `no`, `unknown` |
| `affiliate_program` | `public_program`, `partner_only`, `none_found`, `unknown` |

`free_to_use` value `yes` means the project's own pages describe a way to use the product without a license fee. For downloadable software, that means you can run it. For a hosted product, it means a free plan, free tier, or free credits were stated. Limits may still apply. `no` means the pages said payment is required. `unknown` means you did not find it.

`offering` is a label, not a new licence. `open-source` means the licence field quotes an OSI or FSF-style grant and does not also describe a proprietary edition. `open-core` means the licence field or the vendor page describes a commercial or enterprise licence, a proprietary directory, or extra conditions on commercial use. `commercial` means the pages describe a hosted or proprietary product and did not publish an open-source licence.

`free_tier` is the hosted free plan, free credits, or $0 tier. `yes` needs `free_tier_summary` to say what the page offered, including when it is a one-time credit or a trial. Software that is only free to run is not, by itself, a hosted free tier. `pricing_summary` copies prices that were on the page and tied to a plan. If a number was not clearly tied to a plan, leave it out. `pricing_checked` is the day those two lines were checked. It can be later than `date_verified`. `added_on` is the day the row was added.

`self_hostable` value `yes` means the official pages say you can run it on your own computer or servers. `no` means they do not. `unknown` means you did not find it.

`paid_hosted` value `yes` means a pricing or cloud page described a paid hosted or managed product. `no` means the pages you opened did not describe a current paid hosted product (or they said a hosted service had shut down). `unknown` means you did not find it.

`affiliate_program` records what kind of program page you found. `public_program` means a public commission or affiliate page. `partner_only` means a partner, reseller, or "register a deal" page, not a public affiliate program. `none_found` means no program was found on the pages checked. `unknown` means you did not find it.

`license` is the wording from the project's LICENSE file or an official statement, including extra conditions when the file states them. Do not shorten a custom license into a plain SPDX name the file did not use.

`affiliate_url` in this file is the vendor's own program page, when you found one. It is **not** the tracking link for this site. Leave it empty when there is no such page. Do not put a tracking URL in `tools.json`.

`affiliate_terms` and `affiliate_fee` are research notes about that program page. They are not shown as a Visit button, and they must never be turned into one. The Visit button reads `affiliateLinks` in `src/config.ts` only. When that object has no line for the tool, the button uses `official_url`.

To add a tool, copy an existing block, give it a new `id` (lowercase letters, numbers, hyphens), and use a category name that already exists. The build stops if the category is new. To add a category, add it in `src/lib/categories.ts` as well, with the same name.

To remove a tool, delete its block. If a guide names that `id`, remove it from `src/lib/guides.ts` too. The build tells you which guide still names it.

The wording on the site ("Free to run", "Self-host / local", "Paid cloud exists", and so on) comes from these values. You do not edit that wording for each tool.

## Add an affiliate URL

Once a program approves you, the tracking URL goes only in `affiliateLinks`. Leave that object empty until then.

1. Open `src/config.ts`.
2. Under `affiliateLinks`, add a line with the tool id and your tracking URL:

```ts
export const affiliateLinks: Record<string, string> = {
  ollama: "https://example.com/your-tracking-link",
};
```

3. Build again.

The visit link for that tool then uses your URL, shows a small "affiliate" label, and sets `rel="sponsored noopener"`. Tools without a line keep the official URL. Alphabetical order does not change. The footer disclosure is already on every page. A tool's own page repeats the disclosure above the visit link. A guide repeats it above the tool table when that table includes one of these links.

Leave `affiliateLinks` empty if you have no tracking URL yet. The example above is only a shape. Do not paste a real tracking URL until you have one you intend to use.

## The folders

- `src/pages` — the pages a visitor opens: the home page, the directory, each category, each tool, the guides, and the short pages (about, methodology, privacy, affiliate disclosure).
- `src/components` — pieces those pages share, such as the header, the footer, the tool table, and the visit link.
- `src/lib` — the lists and rules behind the pages: category names, the guide text, how a value is labelled, and which address a visit link uses.
- `src/data` — the facts. `tools.json` is the only file here.
- `src/config.ts` — settings you edit by hand: the site name, the public address, the contact link, and `affiliateLinks`.
- `public` — files copied into the finished site unchanged: the icon, the image used when a page is shared, `robots.txt`, the extra response headers, `_redirects` (301s from `indexhelm.pages.dev` to the live domain), and the IndexNow key file.

Two more folders sit next to those. `src/layouts` is the frame around every page (the title, and the header and footer). `src/styles` is how the site looks.

## Build

You need Node.js 22.

```bash
npm install
npm run build
```

The finished site is the `dist` folder. Open it locally with:

```bash
npm run preview
```

`npm run dev` is only for editing on your own computer.

## Cloudflare Pages

The site is live at [https://index.helmhubtools.com](https://index.helmhubtools.com). Publishing matches RecordHelm: Cloudflare Pages by **Direct Upload** of the `dist` folder. The project is not Git-connected. Cloudflare does not build this site from GitHub. You build on your computer and upload the result.

1. Install Node.js 22.
2. In this folder, run `npm install`, then `npm run build`.
3. In the Cloudflare dashboard, open the Pages project and upload the **contents** of the `dist` folder (Direct Upload).
4. Leave environment variables empty. The site does not use any.
5. Cloudflare Web Analytics is already in the page layout. Do not paste a second snippet. It sets no cookies and does not track visitors across sites.

There is no build command and no output-directory setting on Cloudflare's side when you use Direct Upload. The output directory matters only on your computer: it is `dist`.

If you later connect the Git repository instead of uploading by hand, the settings are:

- Build command: `npm run build`
- Build output directory: `dist`
- Node.js version: 22 (also recorded in `.node-version`)

The public address is set in two places. If you use a different domain, change both, then build and upload again:

- `site` in `astro.config.mjs`
- `siteUrl` in `src/config.ts`

Contact already points at `https://mokrooussov.gumroad.com`. Change `contactUrl` in `src/config.ts` if that address changes.

Category names and introductions are in `src/lib/categories.ts`. The guides are in `src/lib/guides.ts`.
