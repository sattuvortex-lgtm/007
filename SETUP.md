# Capture Studio Mau — Photo Frame Website

This is a product-first catalogue website for custom photo frames and posters, not a flower shop. Floral motifs are only decorative accents.

## Included
- Product categories: Photo frames, Wedding, Magazine, Anime, Wall posters and Customised.
- Product cards with image, description, price and WhatsApp order.
- Order form collects customer's name, phone, address and quantity, then opens WhatsApp to +91 9236909710 with product/order details prefilled.
- Private owner sign-in for `sattuvortex@gmail.com`; dashboard supports photo upload, add product and delete product.
- Yellow, sage green, white and black premium aesthetic, animated frame mockups, floating flower accents and smooth transitions.

## Connect the private owner dashboard
1. Create a project at https://supabase.com.
2. In Authentication > Users, create the owner account using `sattuvortex@gmail.com` and a strong password. Disable public sign-ups.
3. In Project Settings > API, copy Project URL and anon/publishable key.
4. In `app.js`, replace `PASTE_SUPABASE_PROJECT_URL` and `PASTE_SUPABASE_ANON_OR_PUBLISHABLE_KEY`.
5. Open Supabase SQL Editor and run all of `setup.sql`.
6. Never use a service_role or secret key in browser code. Do not share the owner password.

The SQL policies allow visitors to read active catalogue items. Only the authenticated account whose email is `sattuvortex@gmail.com` can add, update or delete products and upload product photos.

## Preview / publish
Open the folder in VS Code and run `index.html` with Live Server. To publish, upload all files to a GitHub repository and enable GitHub Pages from `main` / root.

## Notes
- The sample catalogue includes demonstration images and prices. Replace these with your actual product photos and prices from the owner dashboard.
- The WhatsApp message opens for the customer to review and send; it is not sent silently in the background.
- A website cannot force a monitor/phone to run at 144 Hz. Smooth CSS motion runs at the refresh rate supported by the device and browser.
