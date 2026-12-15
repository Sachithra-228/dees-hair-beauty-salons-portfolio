# Dee's Hair & Beauty Salons: concept website

A concept portfolio and booking site made by SYNCODE from the salon's public Instagram. Plain HTML, CSS and JavaScript. No build step: open `index.html` or deploy the folder as it is.

**Concept: "Channel your best look".** A loader where scissors cut a gold ribbon, a lit vanity mirror hero with sparkles, a service menu with a floating photo preview, a fan of finished looks, reel cards that open Instagram's own player, and a booking flow that builds a printed appointment slip.

## How booking ("channeling") works
There is no server. The visitor picks a branch, a service, a date and time, and a name. The site then opens WhatsApp with a ready message (`wa.me/<branch number>?text=...`) for the visitor to send. Each branch also has a `tel:` call button. Nothing is stored or sent by the website. Times are "preferred", the branch confirms them. No prices, durations, opening hours or availability are shown, because none were published.

## Sources (all public)
- Instagram: https://www.instagram.com/dees_hairbeauty_salons/ (bio, captions, photos, reels, highlights, follower count of 18.4K and about 5,000 posts, as of 15 Dec 2026)
- Branch numbers come from the captions on posts DYmpfmhE_Wp and Dgzu3RahUiw. The hiring post DgwWVErsggo was used only for the two careers buttons, nothing else from it.
- Photos are from posts DYmpfmhE_Wp (hair colour), Dgzu3RahUiw (Sothys Hydra Facial), DcFlbW8CIM5 (LYCON body care), and the makeup transformation posts Dgwnvhbz_RU and DguC8mnNH6W. Reel covers are from reels Dg2TrbGCcLi, Dg7dRI8jQTw, Dg44efjFFoV and DgulTmrCeyh, and the videos play through Instagram's official embed.

## Please confirm with the salon before sharing publicly
1. **Booking goes to real phones.** Every message from the deployed demo reaches the real branch numbers. Confirm they want this, or swap in a test number in `branches` in `script.js`.
2. **Which numbers are on WhatsApp.** Only Colombo 07 (077 660 7607) and Piliyandala (074 015 5855) were confirmed on WhatsApp (the hiring post). The other three come from "Book Your Appointment" captions and may be calls only.
3. **Client permission.** Photos show clients tagged in the posts (for example the hair colour, facial and body care posts). Confirm the salon has their permission to reuse the pictures on a website.
4. **Photographer credits.** Several makeup photos carry watermarks of their photographers (credited in the captions as @mehesuruphotography and @udithaumesh_photography). Credit or approval may be needed.
5. **Brand names.** Sothys Paris and LYCON are named as the salon names them. Confirm they are happy for them to appear.
6. **Business name.** Captions use "Dee's Hair & Beauty Salons", "Dee's Hair, Beauty & Bridal Salon" and "Salon Dee's by Dilukshi Narangoda". Confirm the preferred one.
7. **Service list.** Built from highlights and captions (hair colour, keratin, Hair Botox, Nano Plasty, rebonding, cut and styling, makeup and bridal, Hydra Facial, body scrub, gel nails and nail art). Confirm which are offered at all five branches.
8. **Addresses.** Only branch areas are shown. No street addresses or map pins were published, so none were invented.
9. **Careers.** The salon is hiring senior hairdressers and colourists at Colombo 07 and Piliyandala. Confirm this is still open, or remove the section.
10. **Reel captions.** Reel titles (for example "Hair Botox Treatment") were described from the visible cover images and captions. Confirm they are correct.
11. **Counts.** 18.4K followers, 5 branches and 5,000+ posts will go out of date.
12. **Fonts.** Cormorant Garamond, Jost and Pinyon Script load from Google Fonts. The site works with fallbacks if offline.

## Structure
- `index.html`, `style.css`, `script.js`
- `assets/img/` resized photos (loaded with `loading="lazy"`)
- `assets/favicon.svg`, `favicon.ico`, `assets/apple-touch-icon.png`
- Before deploying, change the `og:image` in `index.html` to an absolute URL of the deployed site.
