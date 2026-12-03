# Merchant guide

## Set up the sample shop

1. In a development store, open **Products → Import** and select [sample-products.csv](../fixtures/sample-products.csv). The file creates six fictional products and adds them to a manual collection named **Drop 001**. The quantities in the file apply to stores with one inventory location. Set inventory by location in Admin for stores with multiple locations. The Running Shorts include a sold-out XL, and the Performance Socks are entirely sold out. [Shopify product CSV guide](https://help.shopify.com/en/manual/products/import-export/using-csv)
2. Attach product media in **Products → product → Media**. Shopify imports product images from accessible URLs, so the sample CSV leaves the image URL blank. For the demo, upload the matching artwork directly from `assets/ns-sample-*.webp`. Use descriptive alt text. The sample artwork depicts fictional apparel.
3. In the **Home page** theme editor, open **NS · Featured drop** and select **Drop 001**. Shopify now fills the grid with collection products automatically. Adjust **Maximum products on the homepage** for a larger drop. The collection page shows the complete catalog through Dawn’s pagination, filters, and sorting. If no collection is picked, you can opt into the visibly labeled concept previews.
4. Manage product names, pricing, pictures, sizes, and availability under **Products**. For the next apparel drop, create a new collection, add the products, and select that collection in **NS · Featured drop**. Selection, product count, and price changes require no theme code changes.

| Store page | Suggested handle | Theme template |
| --- | --- | --- |
| About | `about` | `about` |
| Community | `community` | `community` |
| Events | `events` | `events` |
| Team Gear | `team-gear` | `team-gear` |
| Contact | `contact` | `contact` |

Create these under **Online Store → Pages**. Edit the page intro in **NS · Page introduction** and enter longer copy in the page body. Shopify Admin may only offer templates from the live theme on the page edit screen. To see an unpublished template before launch, open it in that theme’s editor and choose the page as its preview resource. Assign the live template after it becomes available. [Shopify page templates](https://help.shopify.com/en/manual/online-store/themes/theme-structure/templates)

## Edit the storefront

On the **Team Gear** page, open **NS · Team gear** in the theme editor. Each **Teammate** block supplies the photo for a roster card and its athlete profile. Add products with **Gear link** blocks, and give related items the same **Filter label** (for example, Shoes or Apparel). When changing a product, update its image and brand link together. The starting links are for related gear. The default header adds the page link when it is published. If you use a custom header menu, add **Team Gear** under **Content → Menus**.

| Edit | Where to go |
| --- | --- |
| Logo and name | **Theme settings → Logo** and **New Standard identity**. Upload a logo with enough contrast on both light and dark backgrounds, or disable the header overlay. |
| Header navigation | Build the menu under **Content → Menus**. Select it in **NS · Header**. Point Shop to All products or to a collection. Select the About, Community, and Events pages when created. |
| Hero and story | Open **NS · Campaign hero** or **NS · Brand story**. Add a brand photo and alt text, edit the title and copy, and set button URLs. When hiding a section linked by a button, change that button’s destination. |
| Hero video | Upload a short video in the hero section and choose a poster image. The poster remains for reduced motion and whenever the video cannot play. Adjust the overlay and mobile focus while previewing. |
| Section order | In **Home page**, drag sections into order or use the eye icon to hide them. Put the campaign hero first for a transparent header. |
| Athlete shopping cards | Open **NS · Shop by athlete** on the homepage. The cards link to the published `team-gear` page by default. Select that page in the section settings if you use a different handle. |
| Social links | Set Instagram and YouTube under **Theme settings → Social media**. Set Strava under **New Standard identity**. The events section can override the Strava URL. |
| Footer and policies | Choose menus in the footer link blocks and set the Contact link. Edit legal links in the footer’s legal menu or fill in **Settings → Policies** so Shopify’s native policy links appear. |
| Films | In **NS · Film and media**, add a film block, select a thumbnail and paste a public YouTube URL with embedding enabled. The player loads after the visitor clicks **Load film**. It waits for a second click to play. Caption the video in YouTube. |
| Newsletter | Edit the prompts in **NS · Newsletter**. Subscriptions are stored under **Customers** using Shopify’s customer form. Configure consent settings for the store and set up your emails in Shopify or your existing email service. |

## Schedule a drop

1. Make **NS · Drop countdown** visible in the theme editor and enable **Show on storefront**. Leave it hidden between campaigns.
2. Set the drop name, optional photo, and an ISO 8601 release timestamp with an explicit timezone. For **9:00 AM Eastern daylight time**, enter `2027-06-12T09:00:00-04:00`. For the same instant in UTC, enter `2027-06-12T13:00:00Z`. Use the offset that applies on the release day.
3. Set the optional date label if you want everyone to see a date in the club’s timezone. Otherwise, Shopify’s theme script displays the release in each visitor’s local time. Set the release message and optional link, then preview both sides of the cutoff.
4. Countdown signups are tagged `newsletter` and `drop-notify`. Use that tag to send the release email. The timer changes the storefront message. Product publishing and announcement emails are scheduled separately in Shopify.

## Add events and announcements

In **Content → Metaobjects**, add a definition named **Club event** with type `ns_event`. Enable **Storefront access** and use **Active** entries for dates intended to appear. Use `name` as the entry display name. Match these field keys exactly. [Shopify metaobject setup](https://help.shopify.com/en/manual/custom-data/metaobjects/connecting-to-your-online-store/using-metaobjects)

| Label | Field key | Shopify field type | Setup |
| --- | --- | --- | --- |
| Event name | `name` | Single line text | Required |
| Starts at | `starts_at` | Date and time | Optional for announcements |
| Timezone | `timezone` | Single line text | IANA name such as `America/New_York` or `America/Denver`. Defaults to UTC. |
| Location | `location` | Single line text | Meeting point or start location |
| Distance | `distance` | Single line text | A label such as `10 km` or `8–12 mi` |
| Description | `description` | Multi-line text | Session, pace groups, or logistics |
| Image | `image` | File | Restrict to one image |
| Registration link | `registration_url` | URL | Optional. The registration link displays only when filled in. |
| Category | `category` | Single line text | Examples include Group run, Race meetup, Track night, and Announcement |

Add and edit entries under **Content → Metaobjects → Club event**. For a group run or race meetup, set the start time in Admin and verify that the displayed time matches the event venue’s timezone in the store preview. For an announcement, leave the date blank and enable **Show entries without dates as announcements**. The section sorts dated entries chronologically, shows announcements afterward, and can hide past events. Archive past entries as drafts to keep within Shopify’s storefront loop limit of 50 entries. The concept blocks are editable in the theme editor and serve as examples until real content is added. [Shopify Liquid metaobject limits](https://shopify.dev/docs/api/liquid/objects/metaobject_definition)

## Check before launch

- Add approved brand imagery, social links, event registrations, store policies, shipping rates, customer account settings, and checkout settings.
- Test search, products and variants, sold-out states, adding and removing cart items, and checkout in test mode. Submit the contact and newsletter forms and verify delivery or customer records in Admin.
- Confirm mobile menus, social links, the release timezone, and the footer on a phone. Keep the theme in the library as an unpublished preview until approved.
