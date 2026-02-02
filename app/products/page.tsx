'use client'

import Header from '@/components/header'
import Footer from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { useState } from 'react'
import Link from 'next/link'
import { Search } from 'lucide-react'

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('semua')
  const [searchQuery, setSearchQuery] = useState('')

  const products = [
    {
      id: 1,
      name: 'Kaos Ansor NU Hijau',
      price: 75000,
      image: '/baju.jpeg',
      category: 'pakaian',
      description: 'Kaos berkualitas tinggi dengan logo Ansor NU, bahan 100% katun',
    },
    {
      id: 2,
      name: 'Buku Tauhid Madzhab Ahlussunnah',
      price: 85000,
      image: '/buku.jpg',
      category: 'buku-keislaman',
      description: 'Buku pembelajaran tauhid sesuai madzhab Ahlussunnah Wal Jamaah',
    },
    {
      id: 3,
      name: 'Peci Ansor Tradisional',
      price: 45000,
      image: '/peci.jpeg',
      category: 'merchandise',
      description: 'Peci hitam dengan logo Ansor yang elegan, cocok untuk acara resmi',
    },
    {
      id: 4,
      name: 'Atribut Kegiatan Ansor (Set)',
      price: 150000,
      image: 'https://images.unsplash.com/photo-1607987357871-a6fb0a9f3398?w=400&h=400&fit=crop',
      category: 'atribut-kegiatan',
      description: 'Set lengkap atribut untuk kegiatan organisasi Ansor',
    },
    {
      id: 5,
      name: 'Tas Ansor Premium',
      price: 120000,
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
      category: 'merchandise',
      description: 'Tas punggung berkualitas dengan desain modern dan logo Ansor',
    },
    {
      id: 6,
      name: 'Jaket Ansor Official',
      price: 250000,
      image: 'https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=400&h=400&fit=crop',
      category: 'pakaian',
      description: 'Jaket resmi Ansor dengan design eksklusif dan kualitas premium',
    },
  ]

  const categories = [
    { value: 'semua', label: 'Semua Produk' },
    { value: 'pakaian', label: 'Pakaian' },
    { value: 'buku-keislaman', label: 'Buku Keislaman' },
    { value: 'merchandise', label: 'Merchandise' },
    { value: 'atribut-kegiatan', label: 'Atribut Kegiatan' },
  ]

  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === 'semua' || product.category === selectedCategory
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <>
      <Header />
      <main className="min-h-screen flex flex-col bg-background">
        {/* Page Header */}
        <section className="bg-primary text-primary-foreground py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold mb-2">Katalog Produk</h1>
            <p className="text-lg opacity-90">Produk resmi berkualitas dari Ansor NU</p>
          </div>
        </section>

        {/* Content */}
        <div className="flex-1">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Sidebar */}
              <aside className="lg:col-span-1">
                {/* Search */}
                <div className="mb-8">
                  <h3 className="font-semibold text-foreground mb-4">Pencarian</h3>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={18} />
                    <Input
                      type="text"
                      placeholder="Cari produk..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Categories */}
                <div>
                  <h3 className="font-semibold text-foreground mb-4">Kategori</h3>
                  <div className="space-y-2">
                    {categories.map((cat) => (
                      <button
                        key={cat.value}
                        onClick={() => setSelectedCategory(cat.value)}
                        className={`block w-full text-left px-4 py-2 rounded-lg transition-colors ${
                          selectedCategory === cat.value
                            ? 'bg-primary text-primary-foreground font-semibold'
                            : 'text-foreground hover:bg-secondary'
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>
              </aside>

              {/* Products Grid */}
              <div className="lg:col-span-3">
                {filteredProducts.length > 0 ? (
                  <>
                    <p className="text-muted-foreground mb-6">
                      Menampilkan {filteredProducts.length} dari {products.length} produk
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {filteredProducts.map((product) => (
                        <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                          <div className="relative h-48 bg-muted overflow-hidden">
                            <img
                              src={product.image || "/placeholder.svg"}
                              alt={product.name}
                              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                          <CardHeader className="pb-3">
                            <CardTitle className="text-lg line-clamp-2">{product.name}</CardTitle>
                            <CardDescription className="line-clamp-2">{product.description}</CardDescription>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <p className="text-2xl font-bold text-primary">Rp {product.price.toLocaleString('id-ID')}</p>
                            <Link href={`/products/${product.id}`}>
                              <Button className="w-full bg-primary hover:bg-primary/90">Lihat Detail</Button>
                            </Link>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-lg text-muted-foreground">Produk tidak ditemukan</p>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSelectedCategory('semua')
                        setSearchQuery('')
                      }}
                      className="mt-4"
                    >
                      Reset Filter
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </main>
    </>
  )
}
