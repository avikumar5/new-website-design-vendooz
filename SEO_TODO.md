# SEO to-do (later)

Done so far: visible location text in the home hero, FAQ sections with FAQPage markup on every page, per-page titles/descriptions, canonicals, Open Graph image, sitemap.xml, robots.txt, LocalBusiness JSON-LD, one h1 per page, compressed videos.

## Next steps, in rough priority order

1. **Google Business Profile.** Biggest factor for "near me" and map searches. Use the real Palaj address and 10:00 to 20:00 hours (open every day). Free.
2. **Directory listings.** IndiaMART, Dial4Trade, Justdial. They outrank new sites and the links help.
3. **Reviews and project photos.** Local rankings and conversions depend on them. The project detail pages (`/work/[id]`) now have location, highlights and written sections, plus their own titles, descriptions, alt text and Service JSON-LD; still add a photo gallery and real results (machine counts, dates) per project.
4. **Search Console.** The Vercel URL is set in the production env. Submit `sitemap.xml` and check indexing. When a custom domain is bought, change `NEXT_PUBLIC_SITE_URL`, rebuild and re-submit. Nothing ranks until the site is live and indexed.
5. **Review the FAQ answers** in `app/lib/faqs.ts`. They are generic drafts; make them specific (areas, process, a price range if you want to share one).
6. **Service pages: not needed yet.** The only service offered is vending machine installation, so keep one strong `/services` page. Revisit dedicated pages (tea & coffee machines, micro-markets, snack/beverage vending) only when those services launch.

## Target keywords (no volume data, from SERP review)

| Priority | Keyword | Page |
|---|---|---|
| 1 | smart vending machine Ahmedabad / Gandhinagar | Home |
| 1 | vending machine installation Gandhinagar | Services |
| 1 | tea coffee vending machine for office Ahmedabad | On hold: not offered yet |
| 2 | micro market for office / corporate | On hold: not offered yet |
| 2 | snack vending machine installation Ahmedabad | Services |
| 2 | vending machine for gym / college / hospital Gandhinagar | New pages later |
| 3 | vending machine maintenance Ahmedabad | Services |
| 3 | vending machine near IITGN / Palaj / GIFT City | Work (IITGN pages), Contact, About |

Validate volumes with Google Keyword Planner or Search Console once live.

## Open items
- Real Facebook URL (currently `#` in `app/lib/site.ts`).
- Contact details live in one place: `app/lib/site.ts`.
- Contact form only opens the mail / WhatsApp app (no server-side delivery). Not decided yet.
- Work projects are now the three real ones (IIT Gandhinagar library and Hiqom/Ijokha/Jurqia hostels, Awaas hostel at EDII, Jeet Royal). Photo-to-project matching is a guess; confirm.
- The About page still has placeholder facts (founding year, "1,000+ Active Locations"); replace with real ones.
