# E-Commerce Ansor NU

Platform e-commerce profesional untuk Gerakan Pemuda Ansor Nahdlatul Ulama.

## Fitur Utama

- **Homepage Inspiratif** - Menampilkan hero section, nilai-nilai organisasi, dan produk unggulan
- **Katalog Produk** - Daftar produk lengkap dengan filter kategori dan pencarian
- **Detail Produk** - Informasi detail produk dengan deskripsi lengkap
- **Keranjang Belanja** - Kelola produk yang dipilih dengan mudah
- **Checkout** - Proses pemesanan dengan form pengiriman lengkap
- **Akun Pengguna** - Profil dan riwayat pesanan
- **Halaman Tentang** - Informasi tentang Ansor NU dan platform e-commerce
- **Desain Responsif** - Tampilan optimal di semua ukuran layar

## Warna Tema

- **Primary**: Hijau NU (oklch(0.38 0.15 142)) - Warna utama brand
- **Secondary**: Soft Gold (oklch(0.95 0.05 49)) - Warna aksen
- **Background**: White (oklch(0.99 0 0)) - Latar belakang
- **Foreground**: Dark Text (oklch(0.2 0 0)) - Warna teks utama

## Struktur Halaman

```
/
├── page.tsx                    # Beranda
├── products/
│   ├── page.tsx               # Katalog Produk
│   └── [id]/
│       └── page.tsx           # Detail Produk
├── cart/
│   └── page.tsx               # Keranjang Belanja
├── checkout/
│   └── page.tsx               # Proses Checkout
├── account/
│   └── page.tsx               # Akun Pengguna
└── about/
    └── page.tsx               # Tentang Ansor
```

## Komponen Utama

- `Header` - Navigasi utama dengan logo dan menu
- `Footer` - Informasi organisasi dan footer links
- Shadcn UI Components - Tombol, card, input, tabs, dll.

## Kategori Produk

1. **Pakaian** - Kaos, Jaket, dan pakaian resmi Ansor
2. **Buku Keislaman** - Literatur dan referensi Islam
3. **Merchandise** - Tas, Peci, dan aksesori resmi
4. **Atribut Kegiatan** - Peralatan untuk acara organisasi

## Bahasa

- Interface: Bahasa Indonesia yang formal dan sopan
- Fokus pada nilai-nilai religius dan organisasi

## Cara Menggunakan

1. Clone atau download project ini
2. Install dependencies: `npm install`
3. Jalankan development server: `npm run dev`
4. Buka http://localhost:3000

## Teknologi yang Digunakan

- **Framework**: Next.js 15+ (App Router)
- **Styling**: Tailwind CSS v4
- **Components**: shadcn/ui
- **Icons**: lucide-react
- **Database**: Supabase (siap untuk integrasi)

## Catatan

Aplikasi ini adalah template profesional untuk e-commerce Ansor NU. Untuk mengintegrasikan dengan database nyata dan payment gateway, diperlukan konfigurasi lebih lanjut dengan Supabase dan payment processor yang sesuai.

## Kontak

- Email: info@ansor-nu.org
- WhatsApp: +62 812-3456-7890
