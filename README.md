# The Pahadi Brew — Dehradun

A responsive artisan mountain café website for **The Pahadi Brew** (*"A Little Mountain Magic in Every Cup"*), set in the Rajpur foothills of Dehradun, Uttarakhand.

## Local Development

```bash
npm install
npm run dev
```

The development server starts on port `3000`.

## Production Build & Type Check

```bash
npm run lint
npm run build
npm run preview
```

Static production assets are emitted to `dist/` and can be deployed to any static host (Vercel, Netlify, Cloudflare Pages, or GitHub Pages).

## Business & Menu Configuration

- **Business details, hours, maps & WhatsApp**: Edit `src/config/business.ts` (`BUSINESS_CONFIG`).
  - Set `whatsappNumber` (e.g. `'919876543210'`) to open `wa.me` directly with the prefilled enquiry message. When left blank, clicking WhatsApp displays an informative demo notification instead of contacting a placeholder number.
  - Update `mapsUrl`, `address`, `hours`, `phone`, and `social` links in the same file.
- **Menu items & INR pricing**: Edit `src/data/menu.ts` (`SIGNATURE_FAVOURITES` and `MENU_ITEMS`).
- **Gallery & sample testimonials**: Edit `src/data/gallery.ts` and `src/data/reviews.ts`.
