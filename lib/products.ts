export interface Product {
  id: number
  name: string
  price: number
  image: string
  category: string
  description: string
  fullDescription: string
  stock: number
  isFeatured?: boolean
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Kaos Ansor NU Hijau',
    price: 75000,
    image: '/baju.jpeg',
    category: 'pakaian',
    description: 'Kaos berkualitas tinggi dengan logo Ansor NU, bahan 100% katun',
    fullDescription: `Kaos Ansor NU Hijau adalah produk resmi dari Gerakan Pemuda Ansor. Dibuat dengan bahan katun berkualitas tinggi yang nyaman dan tahan lama. Desain logo Ansor yang elegan menjadikan kaos ini cocok untuk berbagai acara, baik kegiatan organisasi maupun acara casual.

Spesifikasi:
- Bahan: 100% Katun Premium
- Warna: Hijau NU dengan Logo Putih
- Ukuran: S, M, L, XL, XXL
- Jahitan: Double Stitch untuk Daya Tahan
- Ketersediaan: Stok Terbatas`,
    stock: 50,
    isFeatured: true,
  },
  {
    id: 2,
    name: 'Buku Tauhid Madzhab Ahlussunnah',
    price: 85000,
    image: '/buku.jpg',
    category: 'buku-keislaman',
    description: 'Buku pembelajaran tauhid sesuai madzhab Ahlussunnah Wal Jamaah',
    fullDescription: `Buku Tauhid Madzhab Ahlussunnah adalah referensi penting untuk memahami konsep tauhid dalam perspektif Ahlussunnah Wal Jamaah. Buku ini disusun dengan cermat oleh para ahli untuk memberikan pemahaman yang mendalam dan mudah dipahami.

Isi Buku:
- Pengantar Tauhid
- Konsep Allah dalam Islam
- Sifat-sifat Allah
- Kepercayaan terhadap Qada dan Qadar
- Praktik Ibadah Berdasarkan Tauhid
- Referensi Kitab dan Hadis

Format:
- Jumlah Halaman: 320 halaman
- Ukuran: A5 (14.8 x 21 cm)
- Binding: Hardcover dengan Dust Jacket
- Bahasa: Indonesia`,
    stock: 30,
    isFeatured: true,
  },
  {
    id: 3,
    name: 'Peci Ansor Tradisional',
    price: 45000,
    image: '/peci.jpeg',
    category: 'merchandise',
    description: 'Peci hitam dengan logo Ansor yang elegan, cocok untuk acara resmi',
    fullDescription: `Peci Ansor Tradisional adalah aksesori resmi yang mewakili identitas Gerakan Pemuda Ansor. Dengan desain klasik dan logo yang rapi, peci ini cocok untuk berbagai acara formal maupun kegiatan organisasi.

Spesifikasi:
- Warna: Hitam
- Logo: Bordir Emas Ansor
- Bahan: Linen berkualitas
- Ukuran: Standard (Adjustable)
- Paket: Includes Kotak Eksklusif
- Kualitas: Premium Handmade`,
    stock: 25,
    isFeatured: true,
  },
  {
    id: 4,
    name: 'Atribut Kegiatan Ansor (Set)',
    price: 150000,
    image: 'https://images.unsplash.com/photo-1607987357871-a6fb0a9f3398?w=400&h=400&fit=crop',
    category: 'atribut-kegiatan',
    description: 'Set lengkap atribut untuk kegiatan organisasi Ansor',
    fullDescription: `Set Atribut Kegiatan Ansor menyediakan segala yang Anda butuhkan untuk kegiatan organisasi. Set ini dirancang untuk memudahkan koordinasi dan memberikan identitas yang jelas bagi peserta kegiatan.

Isi Set:
- 5 Peci Ansor Official
- 5 Identitas Peserta (Badge)
- 2 Bendera Ansor Kecil
- 1 Pita Penghargaan (5 pcs)
- 1 Sertifikat Blank (10 pcs)
- Storage Box Eksklusif

Kegunaan:
- Kegiatan Pelantikan
- Acara Bakti Sosial
- Training dan Workshop
- Gathering Anggota`,
    stock: 15,
  },
  {
    id: 5,
    name: 'Tas Ansor Premium',
    price: 120000,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
    category: 'merchandise',
    description: 'Tas punggung berkualitas dengan desain modern dan logo Ansor',
    fullDescription: `Tas Ansor Premium adalah aksesori fungsional yang menggabungkan gaya dan kepraktisan. Dirancang untuk aktivitas sehari-hari dengan sentuhan identitas Ansor NU.

Spesifikasi:
- Kapasitas: 20-25 Liter
- Material: Polyester Premium 600D
- Desain: Ergonomis dengan Padding
- Warna: Hijau dengan Logo Putih
- Kompartemen: 5 Pockets (Main, Front, Side x2, Inside)
- Straps: Adjustable dengan Padding Confort
- Garansi: 1 Tahun Kualitas`,
    stock: 20,
    isFeatured: true,
  },
  {
    id: 6,
    name: 'Jaket Ansor Official',
    price: 250000,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=400&h=400&fit=crop',
    category: 'pakaian',
    description: 'Jaket resmi Ansor dengan design eksklusif dan kualitas premium',
    fullDescription: `Jaket Ansor Official adalah simbol eksklusivitas dan dedikasi terhadap organisasi. Dibuat dengan material premium dan desain yang mencerminkan profesionalisme Gerakan Pemuda Ansor.

Spesifikasi:
- Bahan: Polyester Oxford Premium 210gsm
- Furing: Katun Lining Berkualitas
- Warna: Hijau Ansor dengan Aksen Emas
- Jahitan: Industrial Grade Double Stitch
- Sizes: M, L, XL, XXL
- Fitur: Water Resistant Outer Layer
- Emblem: Bordir 3D Ansor Official
- Garansi: 2 Tahun Kualitas Material`,
    stock: 12,
  },
]

export const categories = [
  { value: 'semua', label: 'Semua Produk' },
  { value: 'pakaian', label: 'Pakaian' },
  { value: 'buku-keislaman', label: 'Buku Keislaman' },
  { value: 'merchandise', label: 'Merchandise' },
  { value: 'atribut-kegiatan', label: 'Atribut Kegiatan' },
]

export const getFeaturedProducts = () => {
  return products.filter((p) => p.isFeatured).slice(0, 4)
}

export const getProductById = (id: number) => {
  return products.find((p) => p.id === id)
}

export const getProductsByCategory = (category: string) => {
  if (category === 'semua') {
    return products
  }
  return products.filter((p) => p.category === category)
}
