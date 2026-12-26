AKRITI PHOTO STUDIO WEBSITE
============================

Included:
- index.html: website structure/content
- style.css: responsive Royal Blue + Gold design
- script.js: mobile menu, WhatsApp booking form, payment button placeholders

BEFORE PUBLIC LAUNCH
1. Replace demo gallery and hero photos with your own studio photographs.
2. Check the phone number, address and email in index.html.
3. Set up your Razorpay account and create a payment link. Add it to
   PAYMENT_CONFIG.razorpayPaymentLink in script.js.
4. Add your verified UPI ID to PAYMENT_CONFIG.upiId in script.js.
5. Test the booking form and payment links on a phone and computer.
6. Do not publish payment buttons as active until the details are verified.

FREE HOSTING OPTION: GITHUB PAGES
1. Create/sign in to a GitHub account at https://github.com/
2. Create a new public repository, for example: akriti-photo-studio
3. Upload index.html, style.css, script.js and the assets folder.
4. Open repository Settings > Pages.
5. Under Build and deployment, choose Deploy from a branch.
6. Select main branch and /(root), then Save.
7. GitHub will provide the live website address after deployment.

Alternative: Netlify
- Visit https://www.netlify.com/
- Sign up and use Add new site / Deploy manually.
- Drag the extracted website folder into the deploy area.

NOTES
- This is a static website starter. Booking requests open WhatsApp; they are not
  stored in a database or automatically confirmed.
- Payment integration is intentionally left inactive until the studio owner
  adds their own verified Razorpay payment link and UPI ID.
- Google Sites does not directly host custom HTML/CSS as a full custom site.
  Use GitHub Pages or Netlify for this code-based website.
