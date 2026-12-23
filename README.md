# Kashmir Tour Packages: landing page

Plain HTML, CSS and JavaScript. No build step. Upload the whole folder to Hostinger (or any static host) under `public_html/`.

```
index.html        page markup, SEO meta, package cards, FAQ
css/style.css     all styles (mobile-first)
js/script.js      CONFIG + modal, validation, WhatsApp, tracking, schema
assets/images/    optimised WebP/AVIF photos + og-kashmir.jpg (social share)
```

## Before launch

Business details (name, phone, WhatsApp, email, address, Facebook, Instagram, Google listing) and the logo are already set. Still to do:

1. **`js/script.js`, `CONFIG` block at the top.** Set `enquiryEndpoint` and `gtmId`. Until `enquiryEndpoint` is set, the form tells visitors it isn't connected and asks them to call or WhatsApp. **No lead is recorded.** The browser console lists what's missing.
2. **`index.html`.** Replace `https://www.example.com/kashmir-tour-packages/` in the canonical, `og:url` and `og:image` tags. Set `CONFIG.siteUrl` to the same address.
3. **Package cards.** Durations, routes, DELUXE/PREMIUM tags, inclusions, "Ex-Srinagar Airport" and the "Flights not included" note are **sample values**. Prices say "On Request". A note above the cards shows how to set a real price. Each card's `data-package` name feeds the dropdowns, WhatsApp messages and tracking.
4. **Offer pass (hero).** The prices, 15% discount and pass code came from a design reference. Only publish an offer you honour, or delete the `.offer` block.
5. **Houseboat facilities and FAQ answers.** These are written to be safe and generic. Check them against what you actually offer (airport pickup, hotel categories, houseboat amenities).
6. **Reviews.** 23 genuine Google reviews are in `CONFIG.reviews` and show in a slider (arrows, swipe, auto-advance every 5 s). Still to do: set `googleRating` (e.g. `{ value: 4.9, count: 120 }`) to the exact figures on your Google Business Profile. Add `rating: 5` to a review only after checking its stars on Google.
7. **Photo credits.** The package and houseboat photos are Creative Commons images from Wikimedia Commons. The footer credits were removed at your request, so before going live either replace these 6 images with your own photos or credit the photographers somewhere on the site.

## Enquiry endpoint

The form POSTs these fields: `name`, `phone` (normalised to `+91…`), `travellers`, `package`, `form_location`, `page_url`, `referrer`, `submitted_at`, plus `gclid`/`gbraid`/`wbraid`/`utm_*`/`landing_page` when present.

A submission counts as successful **only** on an HTTP 2xx response whose JSON body (if any) doesn't contain `success: false` or `ok: false`.

`enquiryEndpointMode`:
- `"json"`: `application/json`. Use for most CRMs and webhooks (Zapier, Make, Pabbly).
- `"text"`: the same JSON sent as `text/plain`, which avoids a CORS preflight. Use for Google Apps Script.
- `"form"`: `application/x-www-form-urlencoded`. Use for a PHP script reading `$_POST`.

**Google Sheets option (free).** Create a Sheet, then open Extensions > Apps Script and paste:

```js
function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  SpreadsheetApp.getActiveSheet().appendRow([new Date(), d.name, d.phone, d.travellers, d.package, d.form_location, d.gclid || "", d.utm_source || "", d.utm_campaign || "", d.page_url]);
  return ContentService.createTextOutput(JSON.stringify({ success: true })).setMimeType(ContentService.MimeType.JSON);
}
```

Deploy it as a Web app (Execute as: Me; Who has access: Anyone). Then set `enquiryEndpoint` to the `/exec` URL and `enquiryEndpointMode: "text"`.

## Tracking (Google Tag Manager)

Every event is sent with `dataLayer.push({ event, ... })`:

| Event | When | Parameters |
|---|---|---|
| `package_inquiry_click` | "Itinerary" or "Get Quote" on a package card, or the custom-package link (opens the form) | `package_name`, `click_location`, `cta` (`itinerary` / `get_quote`) |
| `houseboat_inquiry` | "Call for Houseboat Booking" | `package_name`, `click_location` |
| `phone_call_click` | Any Call button (only once a phone number is set) | `click_location`, `package_name` |
| `whatsapp_click` | Any WhatsApp button (only once a number is set) | `click_location`, `package_name` |
| `generate_lead` | **Only after the endpoint confirms the enquiry was saved** | `form_location`, `package_name`, `travellers`, `lead_id`, optional `user_data.phone_number` |

In GTM, create a Custom Event trigger for each event name. Then:
- Attach your **Google Ads Conversion Tracking** tag for the lead conversion to `generate_lead`.
- Set up phone and WhatsApp clicks as **separate** conversion actions, ideally Secondary, so they don't inflate the lead count.

`package_inquiry_click` and `houseboat_inquiry` are engagement signals, not conversions.

No GTM? Set `adsConversionId` and `adsLabels` instead, and gtag.js sends the three conversions directly. For Enhanced Conversions, set `enhancedConversions: true`, and only if your privacy policy covers it.
