# Vendooz: Cloudflare Pages + Functions + Brevo + GoDaddy domain

End-to-end setup guide: host the static Next.js site on Cloudflare Pages, send contact-form emails through Brevo from a Pages Function, and point the GoDaddy domain at it.

**Status:** plan only. Nothing in this document has been built or run yet. Sections marked **[Code change]** need the repo changes in Section 6. Section 14 lists what was not verified against official docs.

---

## 1. Architecture

```
Visitor's browser
   |
   |  https://yourdomain.com          (DNS hosted on Cloudflare, registered at GoDaddy)
   v
Cloudflare Pages  ---- serves the static files from /out  (the Next.js export)
   |
   |  POST /api/contact               (the contact form)
   v
Pages Function  functions/api/contact.js   (runs on Cloudflare, holds the secret key)
   |
   |  HTTPS  POST https://api.brevo.com/v3/smtp/email
   v
Brevo  ---->  email to the Vendooz inbox (reply-to = the visitor)
```

Why this shape:

- The site is a **static export** (`output: 'export'` in [next.config.ts](next.config.ts)). Static files cannot hold secrets or send email, so the form needs a small server-side piece. That is the Pages Function.
- Cloudflare's server runtime does not do raw SMTP, so the Function uses **Brevo's HTTP API** (`/v3/smtp/email`). It is the same Brevo account and the same emails, but it authenticates with an **API key**, not an SMTP key. Brevo's docs state these are different credentials.
- The API key lives only in Cloudflare's encrypted secrets. It never appears in the repo or in the JavaScript sent to visitors.

## 2. Cost

| Piece | Plan | Cost |
|---|---|---|
| Cloudflare Pages (hosting) | Free: unlimited requests and bandwidth per Cloudflare's Pages page | Rs 0 |
| Pages Functions | Free plan has its own request limits, check the current Pages pricing page | Rs 0 at contact-form volume |
| Cloudflare DNS | Free | Rs 0 |
| Brevo | Free plan: 300 emails/day. Free emails carry a "Sent with Brevo" footer | Rs 0 |
| GoDaddy | Domain renewal only (you already pay this) | unchanged |

## 3. Before you start (decisions and inventory)

Collect these first. Most problems later come from skipping this section.

1. **Final domain name.** This document uses `yourdomain.com`. (`app/lib/site.ts` mentions `https://vendooz.com` as an example; confirm the real one.)
2. **Does the domain already run email?** Check the GoDaddy DNS page for **MX records**. If the team uses GoDaddy Workspace email, Microsoft 365 or Google Workspace on this domain, those MX/TXT records must be copied to Cloudflare *before* switching nameservers, or email will stop working. If the team only uses Gmail (the site lists `Vendooz.India@gmail.com`) and there are no MX records on the domain, there is nothing to preserve.
3. **Export the current GoDaddy DNS records** (screenshot or copy every row of the DNS table). This is your rollback reference.
4. **Which address receives enquiries?** (`TO_EMAIL`, for example `Vendooz.India@gmail.com`.)
5. **Which address sends them?** (`FROM_EMAIL`.) Use an address **on your own domain**, such as `no-reply@yourdomain.com`, not a Gmail address. Mail claiming to be from `@gmail.com` but sent by Brevo's servers is likely to be rejected or spam-foldered because of Gmail's DMARC policy. This is a general email-deliverability rule; it was not checked against Brevo's docs. The address does not need a real mailbox, because it is only the sender. Replies go to the visitor via `replyTo`.
6. **Accounts needed:** GitHub (repo hosting), Cloudflare, Brevo, GoDaddy login.

## 4. Order of work

```
A. Brevo account + API key                      (Section 5)
B. Add the domain to Cloudflare                 (Section 7)
C. Switch nameservers at GoDaddy                (Section 8)
D. Authenticate the domain in Brevo (DNS)       (Section 9)
E. Repo changes: function + form                (Section 6)
F. Create the Pages project, set env + secrets  (Section 10)
G. Attach the custom domain                     (Section 11)
H. Test, then go-live checklist                 (Sections 12 and 13)
```

Steps B and C start DNS propagation, which can take hours, so begin them early. Do E in parallel while waiting.

---

## 5. Brevo setup

1. Create a Brevo account on the Free plan.
2. Create an **API key**: account menu, **SMTP & API**, **API Keys**, generate a new key, name it `vendooz-website`. Copy it once and store it in a password manager. Do **not** use the "SMTP" tab key; the Function calls the HTTP API.
3. Add the sender: **Senders, Domains & Dedicated IPs**, add `no-reply@yourdomain.com` as a sender. Brevo may email a verification message to it; if there is no mailbox, authenticating the whole domain (Section 9) is the better route.
4. Domain authentication happens in Section 9, once DNS is on Cloudflare.

Free plan limits: 300 sends/day, resets daily, no rollover. A contact form will never approach that.

## 6. Repo changes [Code change]

### 6.1 Folder layout

```
new-website-design-vendooz/
  app/...
  functions/
    api/
      contact.js          <- new, the Pages Function
  .dev.vars               <- new, local secrets (never commit)
  .dev.vars.example       <- new, committed template
```

Use `.js` for the Function, not `.ts`, so the Next.js TypeScript build does not try to type-check it.

### 6.2 `functions/api/contact.js`

```js
// POST /api/contact  ->  validates the enquiry and emails it through Brevo.
// Secrets come from Cloudflare env: BREVO_API_KEY (secret), FROM_EMAIL, TO_EMAIL.

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const clean = (v, max) => String(v ?? "").trim().slice(0, max);

export async function onRequestPost({ request, env }) {
  let data;
  try {
    data = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  // Honeypot: real visitors never fill this hidden field. Pretend success to bots.
  if (data.website) return json({ ok: true });

  const f = {
    name: clean(data.name, 100),
    email: clean(data.email, 200),
    phone: clean(data.phone, 30),
    city: clean(data.city, 100),
    interestedIn: clean(data.interestedIn, 100),
    description: clean(data.description, 2000),
  };

  // Server-side validation (never trust the browser). Keep in step with app/lib/validation.
  const problems = [];
  if (f.name.length < 2) problems.push("name");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) problems.push("email");
  if (f.city.length < 2) problems.push("city");
  if (!f.interestedIn) problems.push("interestedIn");
  if (f.description.length < 10) problems.push("description");
  if (problems.length) return json({ ok: false, error: "Please check: " + problems.join(", ") }, 422);

  if (!env.BREVO_API_KEY || !env.FROM_EMAIL || !env.TO_EMAIL) {
    console.error("Missing BREVO_API_KEY / FROM_EMAIL / TO_EMAIL");
    return json({ ok: false, error: "Server not configured." }, 500);
  }

  const html = `
    <h2>New enquiry from the Vendooz website</h2>
    <p><b>Name:</b> ${esc(f.name)}<br>
    <b>Email:</b> ${esc(f.email)}<br>
    <b>Phone:</b> ${esc(f.phone || "-")}<br>
    <b>City:</b> ${esc(f.city)}<br>
    <b>Interested in:</b> ${esc(f.interestedIn)}</p>
    <p><b>Details:</b><br>${esc(f.description).replace(/\n/g, "<br>")}</p>`;

  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "api-key": env.BREVO_API_KEY,
      "content-type": "application/json",
      accept: "application/json",
    },
    body: JSON.stringify({
      sender: { name: "Vendooz Website", email: env.FROM_EMAIL },
      to: [{ email: env.TO_EMAIL }],
      replyTo: { email: f.email, name: f.name },
      subject: `Website enquiry: ${f.interestedIn}`,
      htmlContent: html,
    }),
  });

  if (!res.ok) {
    console.error("Brevo error", res.status, await res.text());
    return json({ ok: false, error: "Could not send. Please try WhatsApp or call." }, 502);
  }
  return json({ ok: true });
}
```

Notes:

- Only one body type per Brevo request (`htmlContent` here); do not also send `textContent` or `templateId`.
- `esc()` stops visitors injecting HTML into the email you receive.
- To limit abuse later, add Cloudflare Turnstile (free) or a rate-limiting rule; the honeypot only stops simple bots.

### 6.3 Form changes in `app/components/contactus/contactform.tsx`

Currently `sendVia("email")` opens a `mailto:` link ([contactform.tsx:128-138](app/components/contactus/contactform.tsx#L128-L138)). Nothing is sent from the site. Change it to:

1. Add a hidden honeypot input named `website` (off-screen, `tabIndex={-1}`, `autoComplete="off"`, `aria-hidden`).
2. Add `status` state: `"idle" | "sending" | "sent" | "error"`.
3. Replace the email branch with:

```tsx
const submitEnquiry = async () => {
  if (!validateAll()) return;
  setStatus("sending");
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...formData, website: honeypot }),
    });
    if (!res.ok) throw new Error(String(res.status));
    setStatus("sent");
    setFormData(initialData);
  } catch {
    setStatus("error"); // show: "Couldn't send. Please try WhatsApp or call."
  }
};
```

4. Disable the submit button while `sending`, show a success message when `sent`, and keep the WhatsApp button unchanged.
5. Keep the `onSubmit={(e) => e.preventDefault()}` behaviour on the form; wire the email button to `submitEnquiry`.

`next.config.ts` needs **no change**: `/api/contact` is answered by the Pages Function in production, not by Next.js.

### 6.4 Local secrets template

`.dev.vars` (Cloudflare's local equivalent of `.env`, dotenv format):

```
BREVO_API_KEY=xkeysib-your-real-key-here
FROM_EMAIL=no-reply@yourdomain.com
TO_EMAIL=Vendooz.India@gmail.com
```

Commit `.dev.vars.example` with placeholder values, and add `.dev.vars` to `.gitignore`.

### 6.5 Test locally before deploying

```
npm run build
npx wrangler pages dev out
```

Open the printed local URL, submit the form, and confirm an email arrives. (If the Function is not picked up, run the command from the repo root so `./functions` is found.)

### 6.6 Optional: Cloudflare Turnstile (free CAPTCHA alternative)

Turnstile is Cloudflare's CAPTCHA replacement; its Free plan is $0 (up to 20 widgets per Cloudflare's docs). It is a stronger spam filter than the honeypot alone.

1. Cloudflare dashboard, **Turnstile**, **Add widget**, enter `yourdomain.com` (and `localhost` for testing), mode **Managed**. You get a **site key** (public) and a **secret key** (private).
2. Frontend: load Turnstile's script, render the widget in the form, and send the token it produces (`cf-turnstile-response`) along with the form fields. Put the site key in a `NEXT_PUBLIC_TURNSTILE_SITE_KEY` build variable.
3. Function: before calling Brevo, POST the token and `TURNSTILE_SECRET` (add as a Pages **secret**) to `https://challenges.cloudflare.com/turnstile/v0/siteverify`. Reject the request unless the response has `success: true`.
4. Use Turnstile's published test keys for local testing; check Cloudflare's Turnstile docs for the current values.

Not built yet. Ask for it as a follow-up change if wanted.

### 6.7 Security you get with Cloudflare (Free plan)

Per Cloudflare's plans page: unmetered DDoS protection, a free SSL certificate for your domain, and a basic free WAF ruleset aimed at high-severity attacks. Free-plan bot protection is limited to easy-to-detect bad bots. Advanced WAF coverage is on paid plans (Pro, about $25/month). For a static brochure site plus one contact form, the free tier plus Turnstile is a sensible baseline.

---

## 7. Add the domain to Cloudflare

1. Create a free Cloudflare account and choose **Add a domain**, enter `yourdomain.com`, pick the **Free** plan.
2. Cloudflare scans and imports the existing DNS records. **Compare them row by row with your GoDaddy export** (Section 3, item 3). Add anything missing, especially MX and TXT records if the domain has email.
3. Note the **two nameservers** Cloudflare assigns (for example `xxx.ns.cloudflare.com`). Copy them exactly.

## 8. Switch nameservers at GoDaddy

1. GoDaddy: **My Products**, the domain, **DNS** (Manage DNS), scroll to **Nameservers**, **Change**.
2. Choose **I'll use my own nameservers** (wording varies), remove GoDaddy's entries, enter the two Cloudflare nameservers, save.
3. GoDaddy may warn about leaving its DNS; confirm.
4. Return to Cloudflare and click **Check nameservers**. Propagation commonly takes minutes to a few hours and can take up to about a day. Cloudflare emails you when the domain is **Active**.
5. During propagation the existing site (if any) keeps working, because the old DNS records were copied.

From now on, **all DNS edits happen in Cloudflare, not GoDaddy.** GoDaddy remains only the registrar (renewals, WHOIS).

**Why nameservers and not just a CNAME:** Cloudflare's docs say an apex domain (`yourdomain.com`) on Pages needs the domain to be a zone on your Cloudflare account. A CNAME-only setup at an external DNS host works only for subdomains such as `www`.

## 9. Authenticate the domain in Brevo

Do this after the domain is active on Cloudflare. It makes Brevo emails from `@yourdomain.com` pass SPF/DKIM/DMARC checks.

1. Brevo: **Senders, Domains & Dedicated IPs**, **Domains**, add `yourdomain.com`.
2. Brevo shows three records. Add them in **Cloudflare, DNS, Records**:

| Purpose | Type | Name/host | Value |
|---|---|---|---|
| Brevo code | TXT | `@` (the root) | the `brevo-code:...` value Brevo shows |
| DKIM | TXT or CNAME (Brevo shows which) | `brevo1._domainkey` (and `brevo2._domainkey` if shown) | value from Brevo |
| DMARC | TXT | `_dmarc` | for example `v=DMARC1; p=none; rua=mailto:rua@dmarc.brevo.com` |

3. For any **CNAME** record you add in Cloudflare, set the proxy to **DNS only** (grey cloud), otherwise verification can fail. (General Cloudflare behaviour for non-web records; confirm if verification fails.)
4. If the domain **already has a DMARC record**, do not add a second one. Keep the existing record, or edit it deliberately; Brevo's automatic setup asks before replacing it.
5. In Brevo click **Authenticate**. Brevo rejects the domain if any record is missing or the value does not match exactly. DNS changes can take a while to be visible.
6. Brevo's screens are being redesigned for some accounts. If yours differs, follow Brevo's article "Authenticate your domain with Brevo (Brevo code, DKIM, DMARC)".

## 10. Cloudflare Pages project

1. Push the repo to GitHub (branch `new_website_design` or whichever branch you deploy from).
2. Cloudflare dashboard: **Workers & Pages**, **Create**, **Pages**, **Connect to Git**, select the repo.
3. Build settings:

| Setting | Value |
|---|---|
| Framework preset | Next.js (Static HTML Export), or None and fill in manually |
| Build command | `npx next build` (or `npm run build`) |
| Build output directory | `out` |
| Production branch | the branch you want live |

4. **Environment variables** (Settings, Variables and Secrets, for **Production**, and **Preview** if you want preview builds to work):

| Name | Type | Value |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | plain, **build-time** | `https://yourdomain.com` (used by [app/lib/site.ts](app/lib/site.ts) for canonical URLs and SEO; without it the site falls back to `vendooz.vercel.app`) |
| `NODE_VERSION` | plain, build-time | a Node version supported by the installed Next.js (check `package.json` and Next's requirements; 20 or newer is typical) |
| `BREVO_API_KEY` | **Secret** | the key from Section 5 |
| `FROM_EMAIL` | plain | `no-reply@yourdomain.com` |
| `TO_EMAIL` | plain | `Vendooz.India@gmail.com` |

5. Save and deploy. Pages gives you a `<project>.pages.dev` URL. Submit the form there to test before touching the domain.
6. **Deploy from Git, not by uploading `out` by hand.** A manual `wrangler pages deploy out` may skip the `functions/` folder. This was not confirmed in the docs, so Git is the safe route. Every push to the production branch redeploys.
7. Secrets are write-only after saving (you cannot read them back). Changing a secret needs a new deployment to take effect.

## 11. Attach the custom domain

1. Pages project, **Custom domains**, **Set up a custom domain**, enter `yourdomain.com`.
2. Because the zone is on the same Cloudflare account, Cloudflare creates the DNS record for you (a CNAME to the `pages.dev` host; Cloudflare flattens CNAMEs at the apex). Wait until the status shows **Active**; the HTTPS certificate is issued automatically.
3. Add `www.yourdomain.com` too, then make one of them redirect to the other (Cloudflare **Rules, Redirect Rules**), so there is a single canonical address.
4. Set the same URL in `NEXT_PUBLIC_SITE_URL` and redeploy if you changed it after the first build.

## 12. Test checklist

- [ ] `https://yourdomain.com` loads over HTTPS and `www` redirects to the chosen version.
- [ ] All pages load: `/`, `/services`, `/work`, `/about`, `/contact`.
- [ ] Videos and images load (see Section 15 about file sizes).
- [ ] Contact form: submit valid data, success message shows, email arrives at `TO_EMAIL`, Reply goes to the visitor.
- [ ] Submit with bad data (empty fields, bad email): errors shown, no email sent.
- [ ] Brevo dashboard, **Logs / Transactional**: the message shows as delivered.
- [ ] Email not in spam; open "Show original" in Gmail and confirm SPF, DKIM and DMARC say PASS.
- [ ] View page source: the API key appears nowhere.
- [ ] If the domain had email: send and receive a test mail on it.

## 13. Go-live and maintenance

- Keep GoDaddy DNS values exported until a week after go-live.
- **Rollback:** in GoDaddy, set nameservers back to **GoDaddy's default nameservers**. The old DNS records return as they were.
- **Rotate the Brevo key** if it ever leaks: create a new key in Brevo, update the `BREVO_API_KEY` secret in Pages, redeploy, then delete the old key.
- Check Brevo's daily-limit email warnings; the free cap is 300/day.
- Renew the domain at GoDaddy (the registrar stays there).

## 14. Not verified against official docs

These came from search summaries or general knowledge. Confirm on screen as you go:

- GoDaddy and Cloudflare dashboard button labels (they change).
- Whether `wrangler pages deploy out` includes `functions/` (we avoid it by using Git).
- Brevo's exact limits on API sending for free accounts; whether a Gmail address can be used as a verified sender (we avoid it).
- Cloudflare Pages Functions free-plan request limits.
- Exact `NODE_VERSION` value needed for this project's Next.js version.
- DNS propagation time; treat "minutes to about a day" as a guide only.

## 15. Before launch: shrink the videos

The converted screen recordings are 45 to 115 MB each. That slows page loads for visitors and wastes bandwidth. Compress or trim them before deploying, and do not autoplay large videos on mobile. (Pages is unlimited in bandwidth, but visitors' phones are not.)

## 16. Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| Form gets 404 on `/api/contact` | `functions/` not deployed (manual upload) or wrong location | Deploy from Git; folder must be at repo root: `functions/api/contact.js` |
| Form returns 500 "Server not configured" | Missing env/secret in Pages | Add `BREVO_API_KEY`, `FROM_EMAIL`, `TO_EMAIL`, redeploy |
| Form returns 502 | Brevo rejected the call | Check the Pages Function logs; common causes are a wrong key type (SMTP key instead of API key), an unverified sender, or the daily limit |
| Email goes to spam | Domain not authenticated, or Gmail sender used | Complete Section 9; use a `@yourdomain.com` sender |
| Brevo says domain not authenticated | Record missing, typo, or CNAME proxied | Recheck values character for character; set CNAMEs to DNS only; wait for propagation |
| Site shows old content after switch | DNS still propagating or browser cache | Wait, hard refresh, check from mobile data |
| Domain email stopped working after nameserver switch | MX/TXT records not copied to Cloudflare | Add the old MX and TXT records in Cloudflare from your GoDaddy export |
| Canonical URLs/sitemap show `vercel.app` | `NEXT_PUBLIC_SITE_URL` not set at build time | Set it in Pages build variables and redeploy |

---

## Sources

- Cloudflare Pages custom domains: https://developers.cloudflare.com/pages/platform/custom-domains/
- Cloudflare: change nameservers (full setup): https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/
- Cloudflare: deploy a static Next.js site: https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/
- Cloudflare Pages build configuration: https://developers.cloudflare.com/pages/configuration/build-configuration/
- Cloudflare Pages Functions API reference: https://developers.cloudflare.com/pages/functions/api-reference/
- Cloudflare Pages Functions bindings / env: https://developers.cloudflare.com/pages/functions/bindings/
- Cloudflare secrets and `.dev.vars`: https://developers.cloudflare.com/workers/configuration/secrets
- Brevo: send a transactional email: https://developers.brevo.com/docs/send-a-transactional-email.md
- Brevo: SMTP integration (SMTP key vs API key): https://developers.brevo.com/docs/smtp-integration.md
- Brevo: authenticate your domain: https://help.brevo.com/hc/en-us/articles/12163873383186
- Brevo: free plan limits: https://help.brevo.com/hc/en-us/articles/208580669
- GoDaddy to Cloudflare nameserver walkthrough (third party): https://intercom.help/art-storefronts/en/articles/9116779-how-to-change-your-nameservers-from-godaddy-to-cloudflare
