# New Standard Track Club concept

An independent running club and apparel storefront concept built on [Shopify Dawn v15.5.0](https://github.com/Shopify/dawn/releases/tag/v15.5.0). The theme uses Liquid, JSON templates, CSS, and vanilla JavaScript. Shopify handles the catalog, inventory, checkout, customer accounts, and contact and newsletter submissions.

- Run `node preview/serve-local.cjs` and open [the localhost preview](http://localhost:4173/). It includes concept apparel, example events, and a browser-only demo cart. The full shopping and signup flows run in a connected Shopify store.
- [Merchant guide and event setup](docs/merchant-guide.md)
- [Sample product CSV](fixtures/sample-products.csv)

## GitHub Pages preview

The [public storefront preview](https://virenchauhan19.github.io/NewStandard/) deploys from `main` through [GitHub Actions](.github/workflows/pages.yml). It includes separate Shop, About, Community, Events, product, and demo cart pages. The home page includes the embedded YouTube film. Shopify powers commerce in a connected store.

Edit `preview/index.html` for the homepage and shared navigation, or `preview/pages.cjs` for the other pages, concept catalog, and sample schedule. Localhost and GitHub Pages use the same build and images from `preview/pages-media`, with [credits](preview/pages-media-credits.txt). Run `node preview/build-pages.cjs` to assemble the Pages artifact in `_site`.

## Run against a Shopify store

Use Node.js 22.12 or later, Git 2.28 or later, and an account with Themes permission. For a Shopify development store, use the owner or a staff account. Replace `your-store.myshopify.com` with the development store’s actual domain. `shopify auth login` opens a browser for Shopify account sign-in. [Shopify CLI installation and requirements](https://shopify.dev/docs/api/shopify-cli) · [Theme CLI authentication](https://shopify.dev/docs/storefronts/themes/tools/cli)

```sh
npm install -g @shopify/cli@latest
shopify auth login
shopify theme check
shopify theme dev --store your-store.myshopify.com
```

In PowerShell, call `npm.cmd` and `shopify.cmd` if script execution blocks their `.ps1` shims. `theme dev` uploads a temporary development theme and prints storefront and editor URLs. From the editor, import and select sample data using the merchant guide. [Shopify theme dev](https://shopify.dev/docs/api/shopify-cli/theme/theme-dev)

## Connect GitHub and deploy an unpublished preview

1. Review the workspace changes, commit them, and push the branch you want to use for the preview. Keep `assets`, `config`, `layout`, `locales`, `sections`, `snippets`, and `templates` at the repository root.
2. Install Shopify’s GitHub app and grant access to this repository. In the intended store, go to **Online Store → Themes → Add theme → Connect from GitHub** and select the repository and preview branch.
3. Open **Preview** and **Customize** from the new theme library entry. Shopify can commit theme-editor changes back to the connected branch. Pull those changes before editing the same JSON files locally. Product data, content entries, menus, uploaded files, and policies are store data and need setup in each store. [Shopify GitHub integration](https://shopify.dev/docs/storefronts/themes/tools/github)

For an unpublished upload without GitHub, run `shopify theme push --unpublished --store your-store.myshopify.com` or run `shopify theme package` and upload the ZIP under **Add theme → Upload zip file**. Use the theme library preview for sign-off. Publish from the theme library only after approval. [CLI theme commands](https://shopify.dev/docs/api/shopify-cli/theme)

## Theme structure

| Area | Source |
| --- | --- |
| Home and section order | `templates/index.json`, `sections/ns-*.liquid` |
| Global menus, branding and footer | `sections/header-group.json`, `sections/footer-group.json`, `config/settings_schema.json` |
| Product previews and listings | `sections/ns-drop.liquid`, `snippets/ns-product-card.liquid`, Dawn collection and product templates |
| About, Community, Events, Contact | `templates/page.*.json` |
| Visual styling and storefront enhancements | `assets/new-standard.css`, `assets/new-standard.js` |
| Dawn commerce | Product form and variant handling, gallery, filters, predictive search, cart drawer and cart page, customer accounts, and Shopify checkout |

## Verification

Run `shopify theme check` from the repository root. This prototype passed Theme Check with zero errors and seven warnings also present in Dawn v15.5.0. Chromium checks covered 320, 390, 768, and 1440 px layouts, mobile navigation, and local fixtures for dynamic and empty collections, event display, countdown expiry, search, signup field validation, and click-to-load media.

A connected development store is needed to verify Theme Editor changes, CSV import, collection filtering and sorting, product variants and inventory, add-to-cart and cart updates, Shopify search results, account flows, contact and newsletter submissions, metaobject permissions, and checkout in test mode.

The upstream license is in [LICENSE.md](LICENSE.md). Local Barlow Condensed and Inter files are distributed under their [Barlow Condensed license](docs/Barlow-Condensed-OFL.txt) and [Inter license](docs/Inter-OFL.txt).
