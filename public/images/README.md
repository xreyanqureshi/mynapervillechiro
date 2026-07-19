# Image placeholders — how to swap in real photos

Every photo on the site renders through the `SmartImage` component
(`src/components/ui/SmartImage.tsx`). Until you provide a real file, it shows a
tasteful on-brand placeholder block. To go live with a real photo:

1. Drop your image into this folder, e.g. `public/images/dr-tushar.jpg`.
2. Pass its path to the matching `<SmartImage>` via the `src` prop:

   ```tsx
   <SmartImage src="/images/dr-tushar.jpg" alt="Dr. Tushar Rawalji" fill ... />
   ```

   `next/image` then optimizes it automatically (AVIF/WebP, responsive sizes).

## Recommended images & where they appear

| Suggested filename        | Used on            | Ideal size       |
| ------------------------- | ------------------ | ---------------- |
| `hero.jpg`                | Home hero          | 1200 × 1500 (4:5) |
| `dr-tushar.jpg`           | Home + About       | 1200 × 1500 (4:5) |
| `treatment-room.jpg`      | Service pages      | 1500 × 1200 (5:4) |
| `service-chiropractic.jpg`| Chiropractic page  | 1500 × 1200 (5:4) |
| `og.jpg`                  | Social share image | 1200 × 630        |

> The included `og.svg` is a ready-made social-share image. Replace it (and the
> `ogImage` value in `src/lib/site.ts`) with a real photo-based version when ready.

## Tips
- Use real, in-office photos where possible — they convert far better than stock.
- Compress before uploading (e.g. squoosh.app) even though Next re-optimizes.
- Keep `alt` text descriptive for accessibility + SEO.
