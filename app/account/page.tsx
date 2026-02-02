'use client'

import Header from '@/components/header'
import Footer from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import Link from 'next/link'
import { User, ShoppingBag, LogOut } from 'lucide-react'
import { useState } from 'react'

export default function AccountPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  // Sample user data
  const userData = {
    name: 'Muhammad Rizki',
    email: 'rizki@example.com',
    phone: '0812345678',
    address: 'Jl. Gatot Subroto No. 123, Jakarta',
  }

  // Sample orders
  const orders = [
    {
      id: 1,
      number: 'ORD-001-2024',
      date: '2024-01-15',
      total: 195000,
      status: 'Selesai',
      items: ['Kaos Ansor NU Hijau x2', 'Peci Ansor Tradisional x1'],
    },
    {
      id: 2,
      number: 'ORD-002-2024',
      date: '2024-02-01',
      total: 120000,
      status: 'Sedang Diproses',
      items: ['Tas Ansor Premium x1'],
    },
    {
      id: 3,
      number: 'ORD-003-2024',
      date: '2024-02-10',
      total: 85000,
      status: 'Menunggu Konfirmasi',
      items: ['Buku Tauhid Madzhab Ahlussunnah x1'],
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Selesai':
        return 'bg-green-100 text-green-800'
      case 'Sedang Diproses':
        return 'bg-blue-100 text-blue-800'
      case 'Menunggu Konfirmasi':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  if (!isLoggedIn) {
    return (
      <>
        <Header />
        <main className="min-h-screen flex flex-col bg-background">
          <div className="flex-1 flex items-center justify-center py-12">
            <Card className="max-w-md w-full mx-4">
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                    <User className="text-primary" size={32} />
                  </div>
                </div>
                <CardTitle className="text-2xl">Masuk ke Akun</CardTitle>
                <CardDescription>Login untuk melihat pesanan dan profil Anda</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground text-center">
                  Fitur login akan segera tersedia. Untuk saat ini, hubungi admin Ansor untuk bantuan.
                </p>
                <Button
                  onClick={() => setIsLoggedIn(true)}
                  className="w-full bg-primary hover:bg-primary/90"
                >
                  Demo Login
                </Button>
                <Link href="/" className="block">
                  <Button variant="outline" className="w-full bg-transparent">
                    Kembali ke Beranda
                  </Button>
                </Link>
              </CardContent>
            </Card>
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
        {/* Page Header */}
        <section className="bg-primary text-primary-foreground py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Akun Saya</h1>
              <p className="text-primary-foreground/80">Kelola profil dan pesanan Anda</p>
            </div>
            <Button
              variant="outline"
              className="text-foreground bg-secondary hover:bg-secondary/90 gap-2"
              onClick={() => setIsLoggedIn(false)}
            >
              <LogOut size={18} />
              Keluar
            </Button>
          </div>
        </section>

        {/* Content */}
        <div className="flex-1">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Tabs defaultValue="profile" className="space-y-8">
              <TabsList className="grid w-full max-w-md grid-cols-2 bg-secondary">
                <TabsTrigger value="profile" className="text-foreground">
                  <User className="w-4 h-4 mr-2" />
                  Profil
                </TabsTrigger>
                <TabsTrigger value="orders" className="text-foreground">
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  Pesanan
                </TabsTrigger>
              </TabsList>

              {/* Profile Tab */}
              <TabsContent value="profile" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Informasi Profil</CardTitle>
                    <CardDescription>Data pribadi Anda di platform Ansor NU</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="text-sm font-semibold text-muted-foreground">Nama Lengkap</label>
                        <p className="text-lg text-foreground font-medium mt-1">{userData.name}</p>
                      </div>
                      <div>
                        <label className="text-sm font-semibold text-muted-foreground">Email</label>
                        <p className="text-lg text-foreground font-medium mt-1">{userData.email}</p>
                      </div>
                      <div>
                        <label className="text-sm font-semibold text-muted-foreground">Nomor Telepon</label>
                        <p className="text-lg text-foreground font-medium mt-1">{userData.phone}</p>
                      </div>
                      <div>
                        <label className="text-sm font-semibold text-muted-foreground">Status Keanggotaan</label>
                        <p className="text-lg text-foreground font-medium mt-1 text-primary">Anggota Aktif</p>
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-semibold text-muted-foreground">Alamat Utama</label>
                      <p className="text-foreground mt-1">{userData.address}</p>
                    </div>

                    <Button className="bg-primary hover:bg-primary/90">Edit Profil</Button>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Orders Tab */}
              <TabsContent value="orders" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Riwayat Pesanan</CardTitle>
                    <CardDescription>Daftar semua pesanan Anda</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {orders.length === 0 ? (
                      <p className="text-center text-muted-foreground py-8">
                        Anda belum memiliki pesanan
                      </p>
                    ) : (
                      <div className="space-y-4">
                        {orders.map((order) => (
                          <Card key={order.id} className="border-border">
                            <CardHeader className="pb-3">
                              <div className="flex items-start justify-between gap-4">
                                <div>
                                  <p className="font-semibold text-foreground">{order.number}</p>
                                  <p className="text-sm text-muted-foreground">
                                    {new Date(order.date).toLocaleDateString('id-ID', {
                                      year: 'numeric',
                                      month: 'long',
                                      day: 'numeric',
                                    })}
                                  </p>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                                  {order.status}
                                </span>
                              </div>
                            </CardHeader>
                            <CardContent className="space-y-3">
                              <div>
                                <p className="text-sm text-muted-foreground mb-2">Produk:</p>
                                <ul className="text-sm space-y-1">
                                  {order.items.map((item, idx) => (
                                    <li key={idx} className="text-foreground">
                                      • {item}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div className="flex items-center justify-between pt-3 border-t border-border">
                                <span className="text-foreground font-semibold">Total:</span>
                                <span className="text-primary font-bold text-lg">
                                  Rp {order.total.toLocaleString('id-ID')}
                                </span>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            {/* Help Section */}
            <Card className="mt-8 bg-secondary/50 border-secondary">
              <CardHeader>
                <CardTitle className="text-primary">Butuh Bantuan?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-muted-foreground">
                  Jika Anda memiliki pertanyaan atau membutuhkan bantuan, silakan hubungi kami:
                </p>
                <div className="space-y-2 text-sm">
                  <p>
                    <span className="font-semibold">Email:</span> support@ansor-nu.org
                  </p>
                  <p>
                    <span className="font-semibold">WhatsApp:</span> +62 812-3456-7890
                  </p>
                  <p>
                    <span className="font-semibold">Jam Operasional:</span> Senin - Jumat, 09:00 - 17:00 WIB
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <Footer />
      </main>
    </>
  )
}
