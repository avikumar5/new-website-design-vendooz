# SEO to-do (later)

Done so far: per-page titles/descriptions, canonicals, Open Graph image, sitemap.xml, robots.txt, LocalBusiness JSON-LD, one h1 per page, compressed videos.

## Next steps, in rough priority order

1. **Visible location text.** The home hero says "Smart Vending" / "Corporate Snack & Coffee Solutions" with no location. Add "in Ahmedabad & Gandhinagar" to a visible line (no design change).
2. **Google Business Profile.** Biggest factor for "near me" and map searches. Use the real Palaj address and 10:00 to 20:00 hours. Free.
3. **Dedicated service pages.** One page each for tea & coffee machines, micro-markets and snack/beverage vending, each with its own title and FAQ. Main way to rank for the priority 1 and 2 keywords. (Confirm which services are really offered first.)
4. **Directory listings.** IndiaMART, Dial4Trade, Justdial. They outrank new sites and the links help.
5. **Reviews and project photos.** Local rankings and conversions depend on them.
6. **FAQ with FAQ markup**, e.g. "How much does a vending machine cost in Ahmedabad?"
7. **Real domain and Search Console.** Set `NEXT_PUBLIC_SITE_URL` in `.env`, rebuild, submit `sitemap.xml`. Nothing ranks until the site is live on its domain.

## Target keywords (no volume data, from SERP review)

| Priority | Keyword | Page |
|---|---|---|
| 1 | smart vending machine Ahmedabad / Gandhinagar | Home |
| 1 | vending machine installation Gandhinagar | Services |
| 1 | tea coffee vending machine for office Ahmedabad | Services (or own page) |
| 2 | micro market for office / corporate | Services |
| 2 | snack and beverage vending machine Ahmedabad | Services |
| 2 | vending machine for gym / college / hospital Gandhinagar | New pages later |
| 3 | vending machine maintenance / relocation Ahmedabad | Services |
| 3 | vending machine near IITGN / Palaj / GIFT City | Contact / About |

Validate volumes with Google Keyword Planner or Search Console once live.

## Open items
- Real Facebook URL (currently `#` in `app/lib/site.ts`).
- Confirm business days (assumed Mon to Sat).
- Proper 1200x630 Open Graph image (currently the square logo).
- Contact details live in one place: `app/lib/site.ts`.
