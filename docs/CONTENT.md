# Content Guide

This file documents every location where you need to replace placeholder content with real data.

---

## Owner / Brand Identity

| What | Where to edit | Current placeholder |
|---|---|---|
| Owner name | `components/sections/about-section.tsx` line ~56 | `"Coach Dharun"` |
| Owner title | `components/sections/about-section.tsx` line ~57 | `"Coach Dharun · Content Creator"` |
| Owner bio (para 1) | `components/sections/about-section.tsx` | Copy starting "Starting in a 200 sq. ft..." |
| Owner bio (para 2) | `components/sections/about-section.tsx` | Copy starting "Today, Gym Nation..." |
| Pull quote | `components/sections/about-section.tsx` | Block quote starting "I don't just coach bodies..." |
| Credentials | `components/sections/about-section.tsx` `cred` array | NSCA Certified, etc. |
| Owner photo | `components/sections/about-section.tsx` | Replace the gradient `<div>` with `<Image src="..." />` |

---

## Gym Details

| What | Where to edit | Current value |
|---|---|---|
| Gym address | `components/sections/contact-section.tsx`, `components/layout/footer.tsx` | `"No.30,31, Aruna Nagar, Puthur, Bharthi Nagar, Tiruchirappalli, Tamil Nadu 620017"` |
| Phone / Desk | `components/sections/contact-section.tsx`, `components/booking/booking-form.tsx` | `"+91 94431 00000"` |
| Email | `components/sections/contact-section.tsx` | `"coachdharun@gymnation.in"` |
| Google Maps link | `components/sections/contact-section.tsx`, `components/layout/footer.tsx` | `https://maps.app.goo.gl/vXKgtUA9tL3Q4irz8` |
| Session Booking Page | `app/book/page.tsx` | Dedicated Online &amp; Offline Session Booking Route |
| Calculators Suite | `components/sections/calculators-section.tsx` | BMI &amp; Diet / TDEE / Macro Calculator Hub |

---

## Social Links

| Platform | Handle / Channel | Official URL |
|---|---|---|
| YouTube | Coach Dharun | `https://www.youtube.com/c/COACHDHARUN` |
| Instagram | `@gym_nation_trichy_puthur` | `https://www.instagram.com/gym_nation_trichy_puthur?utm_source=ig_web_button_share_sheet&igsi=ZDNlZDc0MzIxNw==` |

---

## Hero Section

| What | Where | Current value |
|---|---|---|
| Main tagline | `components/sections/hero-section.tsx` | `"Forge Your Legacy"` |
| Sub-headline | `components/sections/hero-section.tsx` | `"Premium fitness coaching blended..."` |
| Eyebrow | `components/sections/hero-section.tsx` | `"Elite Coaching · Personal Brand · Community"` |
| Stats | `components/sections/hero-section.tsx` stats array | `"500K+"`, `"2M+"`, `"1,200+"` |

---

## YouTube Content

File: `components/sections/content-section.tsx` → `youtubeVideos` array

Each item:
```ts
{
  id: "VIDEO_ID",        // ← The YouTube video ID (from the URL: youtube.com/watch?v=VIDEO_ID)
  title: "Video Title",
  views: "284K views",
  duration: "18:32",
}
```

Also update the channel link:
```
href="https://youtube.com/@gymnation"   // ← change @gymnation to your handle
```

---

## Instagram Content

File: `components/sections/content-section.tsx` → `instagramPosts` array

Each item:
```ts
{
  id: "post1",
  caption: "Post caption...",
  likes: "14.2K",
  imgPlaceholder: "#B8860B",  // ← Replace with actual image import
}
```

**To use real Instagram images**: import them in the component and replace the gradient `<div>` with:
```tsx
import Image from "next/image"
import postImg from "@/public/images/instagram/post1.jpg"

<Image src={postImg} alt={caption} fill className="object-cover" />
```

Also update the follow link:
```
href="https://instagram.com/gymnation"  // ← change gymnation to your handle
```

---

## Programs

File: `components/sections/programs-section.tsx` → `programs` array

Each item:
```ts
{
  id: "unique-id",
  eyebrow: "Category",
  name: "Programme Name",
  description: "Description copy...",
  duration: "12 weeks",
  groupSize: "1-on-1",
  level: "All levels",
  highlight: false,  // ← set true for ONE featured card
}
```

---

## Testimonials

File: `components/sections/testimonials-section.tsx` → `testimonials` array

```ts
{
  id: 1,
  quote: "The testimonial text...",
  name: "First Last",
  result: "Result achieved",
  program: "Programme name",
  rating: 5,
}
```

---

## Gallery

File: `components/sections/gallery-section.tsx` → `galleryItems` array

**To add real images**:
1. Place images in `public/images/gallery/`
2. Import in the component: `import gymFloor from "@/public/images/gallery/gym-floor.jpg"`
3. Replace the placeholder `<div>` with:
```tsx
<Image src={gymFloor} alt={label} fill className="object-cover" />
```

---

## SEO / Metadata

File: `app/layout.tsx`

```ts
export const metadata: Metadata = {
  title: "Gym Nation — Elite Fitness & Personal Training",  // ← update
  description: "...",                                        // ← update
  openGraph: { ... },                                        // ← update
  twitter: { ... },                                          // ← update
}
```

---

## Contact Form Handler

File: `components/sections/contact-section.tsx` → `handleSubmit` function

Currently fires a fake 1.2s timeout. Replace with:
- **Formspree**: `fetch("https://formspree.io/f/YOUR_ID", { method: "POST", body: new FormData(e.target) })`
- **Next.js Server Action**: create `app/actions/contact.ts`
- **Email service**: Resend, SendGrid, etc.
