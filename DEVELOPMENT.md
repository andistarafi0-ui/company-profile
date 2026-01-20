# 📚 Panduan Pengembangan & Maintenance

## Daftar Isi
1. [Struktur Folder](#struktur-folder)
2. [Component Architecture](#component-architecture)
3. [Styling System](#styling-system)
4. [SEO Implementation](#seo-implementation)
5. [Best Practices](#best-practices)
6. [Troubleshooting](#troubleshooting)

## Struktur Folder

### `/app` - Root Application
- **layout.tsx** - Root layout dengan metadata global
- **page.tsx** - Halaman home
- **globals.css** - Global styles dan Tailwind config
- **sitemap.ts** - XML Sitemap generator
- **robots.ts** - Robots.txt config
- **manifest.ts** - PWA Manifest

### `/app/components` - Komponen Reusable

#### `/components/layout`
- **Header.tsx** - Navigation bar (Client Component)
  - Mobile responsive hamburger menu
  - Navigation links
  - Logo/Brand name

- **Footer.tsx** - Footer section (Server Component)
  - Quick links
  - Contact info
  - Social media
  - Copyright

#### `/components/sections`
- **Hero.tsx** - Landing hero section
  - Main CTA
  - Gradient background
  - Responsive typography

- **Features.tsx** - Features showcase
  - 4 main features
  - Icon based cards
  - Hover effects

### `/app/(pages)` - Route Groups
Menggunakan route groups `()` untuk:
- Organized navigation structure
- Shared layouts per section
- Cleaner URL structure

**Halaman:**
- `/about` - Tentang perusahaan
- `/services` - Daftar layanan
- `/contact` - Form kontak

Setiap folder berisi:
- `layout.tsx` - Metadata untuk halaman
- `page.tsx` - Konten halaman

## Component Architecture

### Naming Convention
- **Server Components** (default) - Digunakan untuk layout dan SEO
- **Client Components** (`"use client"`) - Untuk interaktif (Form, Menu)

### Contoh Server Component
```typescript
// Components/sections/Hero.tsx
export default function Hero() {
  return (
    <section className="...">
      {/* Content */}
    </section>
  );
}
```

### Contoh Client Component
```typescript
// Components/layout/Header.tsx
"use client";

import { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  // ...
}
```

## Styling System

### Tailwind CSS Configuration
- **Color Scheme**: Blue primary, Slate grays
- **Breakpoints**: sm (640px), md (768px), lg (1024px)
- **Custom Components** di `globals.css`

### Custom Component Classes
```css
.container-custom    /* Max-width 6xl dengan padding */
.btn-primary         /* Primary button style */
.btn-secondary       /* Secondary button style */
.section-title       /* Section heading */
.section-subtitle    /* Section subtitle */
```

### Usage
```typescript
<div className="container-custom py-20">
  <h1 className="section-title">Judul</h1>
  <p className="section-subtitle">Subtitle</p>
  <button className="btn-primary">Click Me</button>
</div>
```

## SEO Implementation

### Meta Tags
Setiap halaman memiliki metadata di `layout.tsx`:
```typescript
export const metadata: Metadata = {
  title: "Halaman | Company Profile",
  description: "Deskripsi halaman",
  openGraph: {
    title: "Halaman | Company Profile",
    description: "Deskripsi halaman",
  },
};
```

### Sitemap
Auto-generated di `/sitemap.xml`:
- Includes all pages
- Priority dan changeFrequency
- Last modified dates

### Robots
Configured di `/robots.ts`:
- Allow all user agents
- Disallow /admin, /private
- Link ke sitemap

### Best Practices
1. ✅ Unique titles untuk setiap halaman
2. ✅ Descriptive meta descriptions (150-160 chars)
3. ✅ Semantic HTML (h1, h2, nav, etc)
4. ✅ Open Graph tags untuk social sharing
5. ✅ Mobile responsive design

## Best Practices

### File Organization
```
✅ GOOD:
- Components/ berisi reusable components
- Sections di dalam Components
- Pages di dalam (pages) folder
- Styles di globals.css

❌ AVOID:
- Mixing page logic dengan components
- Too many nested folders
- Inline styles over Tailwind
```

### Naming Conventions
```
✅ GOOD:
- PascalCase untuk components (Header.tsx)
- camelCase untuk functions (handleClick)
- kebab-case untuk folders (components/layout)

❌ AVOID:
- lowercase components (header.tsx)
- Mixed naming styles
```

### Component Props
```typescript
// ✅ GOOD
interface HeaderProps {
  isSticky?: boolean;
}

export default function Header({ isSticky = false }: HeaderProps) {
  // ...
}

// ❌ AVOID
export default function Header(props: any) {
  // ...
}
```

### Type Safety
```typescript
// ✅ GOOD
import type { Metadata } from "next";
import type { PropsWithChildren } from "react";

// ❌ AVOID
import { Metadata } from "next"; // Runtime import
```

## Performance Optimization

### Static Generation
All pages menggunakan SSG untuk optimal performance:
```
✓ Home          - Prerendered
✓ About         - Prerendered
✓ Services      - Prerendered
✓ Contact       - Prerendered (form is client-side)
```

### Image Optimization
Gunakan Next.js Image component ketika menambah images:
```typescript
import Image from "next/image";

<Image 
  src="/images/hero.jpg" 
  alt="Hero image"
  width={1200}
  height={600}
  priority
/>
```

### CSS Optimization
- Tailwind purges unused CSS
- No inline styles
- Reuse component classes

## Menambah Halaman Baru

### Step by Step

1. **Create folder** di `app/(pages)/`:
```bash
mkdir app/(pages)/blog
```

2. **Create layout.tsx** dengan metadata:
```typescript
// app/(pages)/blog/layout.tsx
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog | Company Profile",
  description: "Artikel dan berita terbaru",
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
```

3. **Create page.tsx**:
```typescript
// app/(pages)/blog/page.tsx
import Header from "@/app/components/layout/Header";
import Footer from "@/app/components/layout/Footer";

export default function Blog() {
  return (
    <>
      <Header />
      <main>
        {/* Content */}
      </main>
      <Footer />
    </>
  );
}
```

4. **Update Header.tsx** dengan link baru:
```typescript
const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/about", label: "Tentang" },
  { href: "/blog", label: "Blog" },      // Add
  { href: "/contact", label: "Kontak" },
];
```

5. **Update sitemap.ts**:
```typescript
{
  url: `${baseUrl}/blog`,
  lastModified: new Date(),
  changeFrequency: "weekly",
  priority: 0.7,
}
```

## Troubleshooting

### Build Error: "Unterminated string"
- Check placeholder attributes
- Escape quotes properly: `placeholder="text"`
- Solution: Use double quotes untuk prop, single untuk string

### Dev Server Port Already in Use
```bash
npm run dev -- -p 3001
```

### TypeScript Errors
```bash
# Clear cache
rm -rf .next
npm run build
```

### Styling Not Applied
1. Check class names spelling
2. Ensure Tailwind prefix not added
3. Clear Next.js cache: `rm -rf .next`

### Mobile Menu Not Working
- Ensure `"use client"` in Header.tsx
- Check useState import
- Verify event handlers

## Environment Variables

Create `.env.local`:
```env
NEXT_PUBLIC_SITE_URL=https://company.com
NEXT_PUBLIC_API_URL=http://localhost:3000
```

Public variables:
- Prefix dengan `NEXT_PUBLIC_`
- Accessible dari browser
- Build time replacement

## Deployment Checklist

- [ ] Update metadata di root layout.tsx
- [ ] Update sitemap URLs (production domain)
- [ ] Test build: `npm run build`
- [ ] Test start: `npm start`
- [ ] Check Console & Network tabs
- [ ] Verify SEO meta tags
- [ ] Check mobile responsiveness
- [ ] Push to GitHub
- [ ] Connect ke Vercel
- [ ] Set environment variables di Vercel
- [ ] Deploy!

## Useful Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vercel Deploy](https://vercel.com/docs)

---

**Happy Coding! 🚀**
