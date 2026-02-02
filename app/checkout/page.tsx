'use client'

import React from "react"

import Header from '@/components/header'
import Footer from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import Link from 'next/link'
import { useState } from 'react'
import { CheckCircle } from 'lucide-react'

export default function CheckoutPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    address: '',
    notes: '',
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In real app, would save to database
    setIsSubmitted(true)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  // Sample order data
  const orderItems = [
    { id: 1, name: 'Kaos Ansor NU Hijau', quantity: 2, price: 75000 },
    { id: 2, name: 'Peci Ansor Tradisional', quantity: 1, price: 45000 },
  ]

  const subtotal = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = subtotal * 0.1
  const total = subtotal + tax

  if (isSubmitted) {
    return (
      <>
        <Header />
        <main className="min-h-screen flex flex-col bg-background">
          <div className="flex-1 flex items-center justify-center py-12">
            <Card className="max-w-md w-full mx-4 border-green-200">
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                  <CheckCircle className="text-green-600" size={64} />
                </div>
                <CardTitle className="text-2xl text-green-600">Pesanan Berhasil!</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-center">
                <p className="text-muted-foreground">
                  Terima kasih telah berbelanja di Ansor NU. Pesanan Anda telah diterima dan akan diproses oleh admin.
                </p>

                <div className="bg-secondary/50 p-4 rounded-lg text-sm text-left space-y-2">
                  <p>
                    <span className="font-semibold">Nama:</span> {formData.fullName}
                  </p>
                  <p>
                    <span className="font-semibold">No. HP:</span> {formData.phoneNumber}
                  </p>
                  <p>
                    <span className="font-semibold">Total:</span> Rp {total.toLocaleString('id-ID')}
                  </p>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg text-sm text-muted-foreground">
                  <p className="font-semibold text-foreground mb-2">Langkah Selanjutnya:</p>
                  <ol className="list-decimal list-inside space-y-1">
                    <li>Admin akan menghubungi Anda untuk konfirmasi pesanan</li>
                    <li>Ikuti instruksi pembayaran yang diberikan</li>
                    <li>Produk akan dikirim setelah pembayaran dikonfirmasi</li>
                  </ol>
                </div>

                <div className="pt-4 space-y-2">
                  <Link href="/products" className="block">
                    <Button className="w-full bg-primary hover:bg-primary/90">Lanjut Belanja</Button>
                  </Link>
                  <Link href="/account" className="block">
                    <Button variant="outline" className="w-full bg-transparent">
                      Lihat Pesanan Saya
                    </Button>
                  </Link>
                </div>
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
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold">Checkout</h1>
            <p className="text-primary-foreground/80">Isi data pengiriman Anda</p>
          </div>
        </section>

        {/* Content */}
        <div className="flex-1">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Checkout Form */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Data Penerima</CardTitle>
                    <CardDescription>Isi data pengiriman dengan lengkap dan benar</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      {/* Full Name */}
                      <div>
                        <Label htmlFor="fullName" className="text-foreground font-semibold">
                          Nama Lengkap
                        </Label>
                        <Input
                          id="fullName"
                          name="fullName"
                          type="text"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          placeholder="Masukkan nama lengkap Anda"
                          required
                          className="mt-2"
                        />
                      </div>

                      {/* Phone Number */}
                      <div>
                        <Label htmlFor="phoneNumber" className="text-foreground font-semibold">
                          Nomor Telepon
                        </Label>
                        <Input
                          id="phoneNumber"
                          name="phoneNumber"
                          type="tel"
                          value={formData.phoneNumber}
                          onChange={handleInputChange}
                          placeholder="08xxxxxxxxxx"
                          required
                          className="mt-2"
                        />
                      </div>

                      {/* Address */}
                      <div>
                        <Label htmlFor="address" className="text-foreground font-semibold">
                          Alamat Pengiriman
                        </Label>
                        <Textarea
                          id="address"
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          placeholder="Jalan, Kelurahan, Kecamatan, Kota, Provinsi, Kode Pos"
                          required
                          rows={4}
                          className="mt-2"
                        />
                      </div>

                      {/* Notes */}
                      <div>
                        <Label htmlFor="notes" className="text-foreground font-semibold">
                          Catatan Tambahan (Opsional)
                        </Label>
                        <Textarea
                          id="notes"
                          name="notes"
                          value={formData.notes}
                          onChange={handleInputChange}
                          placeholder="Tulis catatan untuk admin atau kurir..."
                          rows={3}
                          className="mt-2"
                        />
                      </div>

                      {/* Info Box */}
                      <div className="bg-blue-50 p-4 rounded-lg text-sm text-muted-foreground space-y-2">
                        <p className="font-semibold text-foreground">Informasi Penting:</p>
                        <ul className="list-disc list-inside space-y-1">
                          <li>
                            Pembayaran akan dikonfirmasi oleh admin Ansor sebelum produk diproses
                          </li>
                          <li>Anda akan menerima notifikasi melalui WhatsApp/SMS</li>
                          <li>Produk akan dikirim setelah pembayaran dikonfirmasi</li>
                        </ul>
                      </div>

                      <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90">
                        Lanjutkan ke Pembayaran
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Order Summary */}
              <div>
                <Card className="sticky top-20">
                  <CardHeader>
                    <CardTitle>Ringkasan Pesanan</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Items */}
                    <div className="space-y-3 pb-4 border-b border-border">
                      {orderItems.map((item) => (
                        <div key={item.id} className="flex justify-between text-sm">
                          <div>
                            <p className="font-medium text-foreground">{item.name}</p>
                            <p className="text-muted-foreground">x{item.quantity}</p>
                          </div>
                          <p className="font-semibold">
                            Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Totals */}
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between text-muted-foreground">
                        <span>Subtotal</span>
                        <span>Rp {subtotal.toLocaleString('id-ID')}</span>
                      </div>
                      <div className="flex justify-between text-muted-foreground">
                        <span>Pajak (10%)</span>
                        <span>Rp {tax.toLocaleString('id-ID')}</span>
                      </div>
                      <div className="border-t border-border pt-2 flex justify-between font-bold text-base">
                        <span>Total</span>
                        <span className="text-primary">Rp {total.toLocaleString('id-ID')}</span>
                      </div>
                    </div>

                    <Link href="/cart" className="block">
                      <Button variant="outline" className="w-full bg-transparent">
                        Ubah Pesanan
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </main>
    </>
  )
}
