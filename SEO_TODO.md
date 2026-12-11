# SEO to-do (later)

Done so far: visible location text in the home hero, FAQ sections with FAQPage markup on every page, per-page titles/descriptions, canonicals, Open Graph image, sitemap.xml, robots.txt, LocalBusiness JSON-LD, one h1 per page, compressed videos.

## Next steps, in rough priority order

2. **Google Business Profile.** Biggest factor for "near me" and map searches. Use the real Palaj address and 10:00 to 20:00 hours. Free.
3. **Service pages: not needed yet.** Confirmed: the only service offered is vending machine installation, so there is nothing to split into separate pages. Keep one strong `/services` page (own FAQ later). Revisit dedicated pages (tea & coffee machines, micro-markets, snack/beverage vending) only when those services actually launch.
4. **Directory listings.** IndiaMART, Dial4Trade, Justdial. They outrank new sites and the links help.
5. **Reviews and project photos.** Local rankings and conversions depend on them.
7. **Real domain and Search Console.** Set `NEXT_PUBLIC_SITE_URL` in `.env`, rebuild, submit `sitemap.xml`. Nothing ranks until the site is live on its domain.

## Target keywords (no volume data, from SERP review)

| Priority | Keyword | Page |
|---|---|---|
| 1 | smart vending machine Ahmedabad / Gandhinagar | Home |
| 1 | vending machine installation Gandhinagar | Services |
| 1 | tea coffee vending machine for office Ahmedabad | On hold: not offered yet |
| 2 | micro market for office / corporate | On hold: not offered yet |
| 2 | snack vending machine installation Ahmedabad | Services |
| 2 | vending machine for gym / college / hospital Gandhinagar | New pages later |
| 3 | vending machine maintenance / relocation Ahmedabad | Services |
| 3 | vending machine near IITGN / Palaj / GIFT City | Contact / About |

Validate volumes with Google Keyword Planner or Search Console once live.

## Open items
- Real Facebook URL (currently `#` in `app/lib/site.ts`).
- Contact details live in one place: `app/lib/site.ts`.
