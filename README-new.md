# Company Profile Website

Website profil perusahaan yang profesional, modern, dan SEO-friendly dibangun dengan teknologi terkini.

## 🚀 Fitur Utama

- **Next.js 16** dengan App Router dan TypeScript
- **Tailwind CSS** untuk styling responsif
- **Static Generation (SSG)** untuk performa optimal
- **SEO Friendly** dengan metadata lengkap, sitemap, dan robots.txt
- **Mobile Responsive** design yang sempurna
- **PWA Ready** dengan manifest support
- **Clean Code** dan best practices

## 📁 Struktur Project

```
company-profile/
├── app/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx      # Navigation header
│   │   │   └── Footer.tsx      # Footer component
│   │   └── sections/
│   │       ├── Hero.tsx        # Hero section
│   │       └── Features.tsx    # Features showcase
│   ├── (pages)/               # Route group untuk halaman
│   │   ├── about/
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── services/
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   └── contact/
│   │       ├── layout.tsx
│   │       └── page.tsx
│   ├── globals.css            # Global styles
│   ├── layout.tsx             # Root layout
│   ├── page.tsx               # Home page
│   ├── sitemap.ts             # XML Sitemap
│   ├── robots.ts              # Robots.txt
│   └── manifest.ts            # PWA Manifest
├── public/                    # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.js         # Tailwind configuration
└── README.md
```

## 🛠️ Tech Stack

- **Framework**: Next.js 16.1.4
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Font**: Google Fonts (Geist)
- **Linting**: ESLint
- **Hosting**: Vercel

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ atau lebih baru
- npm atau yarn

### Installation

1. Clone repository:
```bash
git clone <repository-url>
cd company-profile
```

2. Install dependencies:
```bash
npm install
```

3. Jalankan development server:
```bash
npm run dev
```

4. Buka [http://localhost:3000](http://localhost:3000) di browser

## 📝 Available Scripts

```bash
# Development server (with hot reload)
npm run dev

# Production build
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

## 📄 Halaman yang Tersedia

| Halaman | URL | Deskripsi |
|---------|-----|-----------|
| Home | `/` | Halaman utama dengan hero dan features |
| Tentang Kami | `/about` | Informasi perusahaan, visi, dan misi |
| Layanan | `/services` | Daftar lengkap layanan yang ditawarkan |
| Kontak | `/contact` | Form kontak dan informasi hubungi kami |

## 🎨 Komponen Utama

### Header
- Responsive navigation
- Mobile menu dengan hamburger
- Active link indicator

### Footer
- Quick links
- Contact information
- Social media links
- Copyright info

### Hero Section
- Call-to-action buttons
- Gradient background
- Responsive typography

### Features Section
- 4 fitur utama dengan icon
- Card layout dengan hover effect
- Responsive grid

## 🔍 SEO Optimization

- ✅ Meta tags lengkap di setiap halaman
- ✅ Open Graph support
- ✅ XML Sitemap auto-generated
- ✅ Robots.txt untuk search engines
- ✅ Schema markup siap
- ✅ Mobile-friendly responsive design
- ✅ Fast loading dengan SSG

## 📱 Responsiveness

Website fully responsive di:
- Mobile (320px+)
- Tablet (768px+)
- Desktop (1024px+)

## 🛡️ Best Practices

- ✅ TypeScript strict mode
- ✅ ESLint configuration
- ✅ Semantic HTML
- ✅ Accessibility considerations
- ✅ Performance optimized
- ✅ Clean code structure
- ✅ Component reusability

## 📊 Performance

- Static generation untuk semua halaman
- Optimized CSS dengan Tailwind
- Image optimization ready
- Zero JavaScript on static pages

## 🚀 Deployment ke Vercel

1. Push code ke GitHub
2. Connect repository di Vercel
3. Deploy dengan satu klik

```bash
# Atau menggunakan Vercel CLI
npm i -g vercel
vercel
```

## 📝 Customization

### Mengubah Warna Brand
Edit file `app/globals.css` dan components untuk mengubah warna tema.

### Menambah Halaman Baru
1. Buat folder di `app/(pages)/`
2. Tambahkan `layout.tsx` dengan metadata
3. Buat `page.tsx` dengan konten
4. Update link di `Header.tsx`
5. Add ke `sitemap.ts`

### Mengupdate Konten
- Edit file `.tsx` sesuai kebutuhan
- Gunakan component reusable dari `components/`
- Tailwind classes untuk styling

## 📧 Contact Form

Contact form di halaman `/contact` saat ini menampilkan demo. Untuk production:

1. Setup email service (SendGrid, Mailgun, etc)
2. Create API route di `app/api/contact/route.ts`
3. Update form handler untuk POST ke API

```typescript
// Contoh API route
export async function POST(request: Request) {
  const data = await request.json();
  // Send email logic here
  return Response.json({ success: true });
}
```

## 🐛 Troubleshooting

### Port sudah digunakan
```bash
npm run dev -- -p 3001
```

### Build error
```bash
rm -rf .next
npm run build
```

### Clear cache
```bash
rm -rf .next node_modules
npm install
npm run dev
```

## 📄 License

MIT

## 👨‍💻 Author

Created with ❤️ untuk Company Profile

## 🤝 Support

Untuk pertanyaan atau bantuan, hubungi: info@company.com

---

**Last Updated**: January 2026
