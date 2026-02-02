'use client'

import Header from '@/components/header'
import Footer from '@/components/footer'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ShoppingBag, Heart, Users } from 'lucide-react'

export default function Home() {
  const featuredProducts = [
    {
      id: 1,
      name: 'Kaos Ansor NU Hijau',
      price: 75000,
      image: '/baju.jpeg',
      category: 'Pakaian',
    },
    {
      id: 2,
      name: 'Buku Tauhid Madzhab Ahlussunnah',
      price: 85000,
      image: '/buku.jpg',
      category: 'Buku Keislaman',
    },
    {
      id: 3,
      name: 'Peci Ansor Tradisional',
      price: 45000,
      image: '/peci.jpeg',
      category: 'Merchandise',
    },
    {
      id: 4,
      name: 'Tas Ansor Premium',
      price: 120000,
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
      category: 'Merchandise',
    },
  ]

  const values = [
    {
      icon: Heart,
      title: 'Amanah',
      description: 'Kepercayaan dan tanggung jawab adalah fondasi setiap transaksi kami.',
    },
    {
      icon: Users,
      title: 'Khidmah',
      description: 'Kami berkomitmen melayani dengan sepenuh hati untuk kemajuan bersama.',
    },
    {
      icon: ShoppingBag,
      title: 'Kebermanfaatan',
      description: 'Setiap pembelian berkontribusi pada kemandirian ekonomi organisasi.',
    },
  ]

  return (
    <>
      <Header />
      <main className="min-h-screen flex flex-col">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                Belanja Produk Resmi
              </h2>
              <p className="text-2xl font-semibold mb-2">Ansor & Nahdlatul Ulama</p>
              <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                Dukung kemandirian ekonomi organisasi melalui pembelian produk pilihan yang dirancang dengan khidmah dan
                berkah.
              </p>
              <Link href="/products">
                <Button size="lg" className="bg-secondary text-foreground hover:bg-secondary/90">
                  Mulai Belanja
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-3xl font-bold text-center mb-12 text-primary">Nilai-Nilai Organisasi Kami</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon
                return (
                  <Card key={index} className="border border-border hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                        <Icon className="text-primary" size={24} />
                      </div>
                      <CardTitle className="text-primary">{value.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{value.description}</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* Featured Products Section */}
        <section className="py-16 md:py-24 bg-secondary/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <h3 className="text-3xl font-bold text-primary mb-2">Produk Unggulan</h3>
              <p className="text-muted-foreground">Koleksi produk pilihan dari Ansor NU dengan kualitas terbaik</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative h-48 bg-muted overflow-hidden">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <CardTitle className="text-lg line-clamp-2">{product.name}</CardTitle>
                        <CardDescription className="text-sm">{product.category}</CardDescription>
                      </div>
                    </div>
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
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h3 className="text-3xl font-bold mb-4">Bergabunglah dengan Gerakan Ansor NU</h3>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Belanja produk resmi Ansor NU dan jadilah bagian dari pergerakan yang bermakna bagi organisasi dan
              masyarakat.
            </p>
            <Link href="/products">
              <Button size="lg" className="bg-secondary text-foreground hover:bg-secondary/90">
                Jelajahi Semua Produk
              </Button>
            </Link>
          </div>
        </section>

        {/* Footer */}
        <Footer />
      </main>
    </>
  )
}
