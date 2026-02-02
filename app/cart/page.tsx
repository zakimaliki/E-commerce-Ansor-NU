'use client'

import Header from '@/components/header'
import Footer from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'
import { Trash2, ShoppingBag } from 'lucide-react'
import { useState } from 'react'

export default function CartPage() {
  const [cartItems, setCartItems] = useState<any[]>([])

  const removeItem = (id: number) => {
    setCartItems(cartItems.filter((item) => item.id !== id))
  }

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id)
    } else {
      setCartItems(
        cartItems.map((item) =>
          item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item,
        ),
      )
    }
  }

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = subtotal * 0.1 // 10% tax
  const total = subtotal + tax

  return (
    <>
      <Header />
      <main className="min-h-screen flex flex-col bg-background">
        {/* Page Header */}
        <section className="bg-primary text-primary-foreground py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold">Keranjang Belanja</h1>
          </div>
        </section>

        {/* Content */}
        <div className="flex-1">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {cartItems.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingBag size={48} className="mx-auto text-muted-foreground mb-4" />
                <h2 className="text-2xl font-bold text-foreground mb-4">Keranjang Anda Kosong</h2>
                <p className="text-muted-foreground mb-8">
                  Mulai belanja produk resmi Ansor NU sekarang juga
                </p>
                <Link href="/products">
                  <Button className="bg-primary hover:bg-primary/90">Lanjut Belanja</Button>
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Cart Items */}
                <div className="lg:col-span-2">
                  <Card>
                    <CardHeader>
                      <CardTitle>Produk dalam Keranjang ({cartItems.length})</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {cartItems.map((item) => (
                        <div
                          key={item.id}
                          className="flex gap-4 pb-4 border-b border-border last:border-b-0 last:pb-0"
                        >
                          <div className="w-20 h-20 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                            <img
                              src={item.image || "/placeholder.svg"}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-foreground">{item.name}</h3>
                            <p className="text-sm text-muted-foreground mb-2">
                              Rp {item.price.toLocaleString('id-ID')} / unit
                            </p>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="px-2 py-1 border border-border rounded hover:bg-secondary"
                              >
                                −
                              </button>
                              <span className="w-8 text-center">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="px-2 py-1 border border-border rounded hover:bg-secondary"
                              >
                                +
                              </button>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-primary mb-2">
                              Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                            </p>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="text-red-600 hover:text-red-700 p-2"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      ))}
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
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Subtotal</span>
                          <span>Rp {subtotal.toLocaleString('id-ID')}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Pajak (10%)</span>
                          <span>Rp {tax.toLocaleString('id-ID')}</span>
                        </div>
                        <div className="border-t border-border pt-2 flex justify-between font-bold text-lg">
                          <span>Total</span>
                          <span className="text-primary">Rp {total.toLocaleString('id-ID')}</span>
                        </div>
                      </div>

                      <div className="bg-secondary/50 p-4 rounded-lg text-sm text-muted-foreground">
                        <p className="font-semibold text-foreground mb-2">Catatan Penting:</p>
                        <p>
                          Pastikan data Anda sudah benar sebelum melanjutkan ke checkout. Pembayaran akan dikonfirmasi
                          oleh admin Ansor.
                        </p>
                      </div>

                      <Link href="/checkout" className="block">
                        <Button className="w-full bg-primary hover:bg-primary/90 h-11">
                          Lanjut ke Checkout
                        </Button>
                      </Link>

                      <Link href="/products" className="block">
                        <Button variant="outline" className="w-full bg-transparent">
                          Lanjut Belanja
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}
          </div>
        </div>

        <Footer />
      </main>
    </>
  )
}
