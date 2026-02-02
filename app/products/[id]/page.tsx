'use client'

import Header from '@/components/header'
import Footer from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, ShoppingCart } from 'lucide-react'
import { useParams } from 'next/navigation'

export default function ProductDetailPage() {
  const params = useParams()
  const productId = params.id as string
  const [quantity, setQuantity] = useState(1)

  // Sample product data - in real app would fetch from database
  const products: Record<string, any> = {
    '1': {
      id: 1,
      name: 'Kaos Ansor NU Hijau',
      price: 75000,
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop',
      category: 'Pakaian',
      stock: 50,
      description: 'Kaos berkualitas tinggi dengan logo Ansor NU, bahan 100% katun',
      fullDescription: `Kaos Ansor NU Hijau adalah produk resmi dari Gerakan Pemuda Ansor. Dibuat dengan bahan katun berkualitas tinggi yang nyaman dan tahan lama. Desain logo Ansor yang elegan menjadikan kaos ini cocok untuk berbagai acara, baik kegiatan organisasi maupun acara casual.

Spesifikasi:
- Bahan: 100% Katun Premium
- Warna: Hijau NU dengan Logo Putih
- Ukuran: S, M, L, XL, XXL
- Jahitan: Double Stitch untuk Daya Tahan
- Ketersediaan: Stok Terbatas`,
    },
    '2': {
      id: 2,
      name: 'Buku Tauhid Madzhab Ahlussunnah',
      price: 85000,
      image: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=600&h=600&fit=crop',
      category: 'Buku Keislaman',
      stock: 30,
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
    },
    '3': {
      id: 3,
      name: 'Peci Ansor Tradisional',
      price: 45000,
      image: 'https://images.unsplash.com/photo-1575989040309-dcf1f7a89b4a?w=600&h=600&fit=crop',
      category: 'Merchandise',
      stock: 25,
      description: 'Peci hitam dengan logo Ansor yang elegan, cocok untuk acara resmi',
      fullDescription: `Peci Ansor Tradisional adalah aksesori resmi yang mewakili identitas Gerakan Pemuda Ansor. Dengan desain klasik dan logo yang rapi, peci ini cocok untuk berbagai acara formal maupun kegiatan organisasi.

Spesifikasi:
- Warna: Hitam
- Logo: Bordir Emas Ansor
- Bahan: Linen berkualitas
- Ukuran: Standard (Adjustable)
- Paket: Includes Kotak Eksklusif
- Kualitas: Premium Handmade`,
    },
    '4': {
      id: 4,
      name: 'Atribut Kegiatan Ansor (Set)',
      price: 150000,
      image: 'https://images.unsplash.com/photo-1607987357871-a6fb0a9f3398?w=600&h=600&fit=crop',
      category: 'Atribut Kegiatan',
      stock: 15,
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
    },
    '5': {
      id: 5,
      name: 'Tas Ansor Premium',
      price: 120000,
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop',
      category: 'Merchandise',
      stock: 20,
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
    },
    '6': {
      id: 6,
      name: 'Jaket Ansor Official',
      price: 250000,
      image: 'https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=600&h=600&fit=crop',
      category: 'Pakaian',
      stock: 12,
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
    },
  }

  const product = products[productId]

  if (!product) {
    return (
      <>
        <Header />
        <main className="min-h-screen flex flex-col bg-background">
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-foreground mb-4">Produk Tidak Ditemukan</h1>
              <Link href="/products">
                <Button className="bg-primary hover:bg-primary/90">Kembali ke Produk</Button>
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="min-h-screen flex flex-col bg-background">
        <div className="flex-1">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Breadcrumb */}
            <Link href="/products" className="flex items-center gap-2 text-primary hover:text-primary/80 mb-8">
              <ChevronLeft size={20} />
              <span>Kembali ke Produk</span>
            </Link>

            {/* Product Detail */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Product Image */}
              <div className="flex items-center justify-center bg-muted rounded-lg overflow-hidden h-96">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Product Info */}
              <div className="flex flex-col justify-between">
                <div>
                  <p className="text-sm font-semibold text-primary mb-2">{product.category}</p>
                  <h1 className="text-4xl font-bold text-foreground mb-4">{product.name}</h1>

                  <p className="text-2xl font-bold text-primary mb-4">Rp {product.price.toLocaleString('id-ID')}</p>

                  {/* Stock Status */}
                  <div className="mb-6">
                    {product.stock > 0 ? (
                      <p className="text-green-600 font-semibold">
                        ✓ Stok Tersedia ({product.stock} unit)
                      </p>
                    ) : (
                      <p className="text-red-600 font-semibold">✗ Stok Habis</p>
                    )}
                  </div>

                  {/* Description */}
                  <div className="mb-8">
                    <h3 className="font-semibold text-foreground mb-2">Deskripsi Produk</h3>
                    <p className="text-muted-foreground whitespace-pre-wrap leading-relaxed">
                      {product.fullDescription}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-4">
                  {product.stock > 0 && (
                    <div className="flex items-center gap-4">
                      <span className="font-semibold text-foreground">Jumlah:</span>
                      <div className="flex items-center border border-border rounded-lg">
                        <button
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          className="px-4 py-2 hover:bg-secondary"
                        >
                          −
                        </button>
                        <Input
                          type="number"
                          value={quantity}
                          onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                          className="w-20 text-center border-0"
                          min="1"
                          max={product.stock}
                        />
                        <button
                          onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                          className="px-4 py-2 hover:bg-secondary"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  )}

                  <Button
                    size="lg"
                    disabled={product.stock === 0}
                    className="w-full bg-primary hover:bg-primary/90 gap-2"
                  >
                    <ShoppingCart size={20} />
                    Tambah ke Keranjang
                  </Button>

                  {product.stock === 0 && (
                    <p className="text-center text-muted-foreground">Hubungi kami untuk notifikasi ketersediaan stok</p>
                  )}
                </div>
              </div>
            </div>

            {/* Related Info */}
            <Card className="mt-12 border-primary/20">
              <CardHeader>
                <CardTitle className="text-primary">Informasi Penting</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-muted-foreground">
                <p>
                  <span className="font-semibold text-foreground">Produk Resmi:</span> Semua produk adalah produk resmi
                  yang dibuat dengan kualitas terbaik untuk organisasi Ansor NU.
                </p>
                <p>
                  <span className="font-semibold text-foreground">Pengiriman:</span> Kami melayani pengiriman ke seluruh
                  Indonesia dengan berbagai pilihan kurir.
                </p>
                <p>
                  <span className="font-semibold text-foreground">Pembayaran:</span> Pembayaran akan dikonfirmasi oleh
                  admin Ansor sebelum produk diproses.
                </p>
                <p>
                  <span className="font-semibold text-foreground">Dukungan Ekonomi:</span> Setiap pembelian berkontribusi
                  pada kemandirian ekonomi Gerakan Pemuda Ansor.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        <Footer />
      </main>
    </>
  )
}
