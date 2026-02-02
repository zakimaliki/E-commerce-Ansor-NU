'use client'

import Header from '@/components/header'
import Footer from '@/components/footer'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Heart, Users, Target, BookOpen } from 'lucide-react'

export default function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: 'Amanah',
      description:
        'Kami memegang amanah sebagai tanggung jawab utama dalam setiap aspek organisasi dan layanan kepada masyarakat.',
    },
    {
      icon: Users,
      title: 'Khidmah',
      description:
        'Melayani dengan sepenuh hati adalah komitmen kami untuk kemajuan bersama dan kesejahteraan umat.',
    },
    {
      icon: Target,
      title: 'Kebermanfaatan',
      description:
        'Setiap inisiatif dirancang untuk memberikan manfaat nyata bagi organisasi, anggota, dan masyarakat luas.',
    },
  ]

  return (
    <>
      <Header />
      <main className="min-h-screen flex flex-col bg-background">
        {/* Hero Section */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Tentang Gerakan Pemuda Ansor</h1>
            <p className="text-lg opacity-90 max-w-2xl mx-auto">
              Memahami misi, visi, dan nilai-nilai yang mendorong organisasi Ansor NU dalam berkhidmah kepada
              masyarakat.
            </p>
          </div>
        </section>

        {/* Content */}
        <div className="flex-1">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            {/* History Section */}
            <section className="mb-16">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl font-bold text-primary mb-6">Sejarah Singkat Ansor NU</h2>
                  <div className="space-y-4 text-muted-foreground leading-relaxed">
                    <p>
                      Gerakan Pemuda Ansor adalah gerakan pemuda yang berdiri di bawah naungan Nahdlatul Ulama (NU),
                      organisasi Islam terbesar di Indonesia. Ansor didirikan dengan tujuan untuk menggerakkan pemuda
                      Muslim dalam wadah yang terstruktur dan berorientasi pada nilai-nilai keislaman.
                    </p>
                    <p>
                      Sebagai organisasi pernaungan NU, Ansor mengikuti ajaran Islam menurut madzhab Ahlussunnah Wal
                      Jamaah, yang merupakan jalan tengah dalam pemahaman agama Islam. Organisasi ini telah berkontribusi
                      signifikan dalam berbagai bidang sosial, budaya, dan dakwah di Indonesia.
                    </p>
                    <p>
                      Dengan semangat Amanah (Tanggung Jawab), Khidmah (Pelayanan), dan Kebermanfaatan (Utilitas), Ansor
                      terus berinovasi dan beradaptasi dengan perkembangan zaman sambil tetap menjaga nilai-nilai Islam
                      yang fundamental.
                    </p>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg p-8 border-2 border-primary/30">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold text-primary mb-2">Nahdlatul Ulama</h3>
                      <p className="text-muted-foreground">
                        Organisasi Islam tradisional terbesar di Indonesia dengan jutaan anggota aktif di seluruh
                        nusantara.
                      </p>
                    </div>
                    <div className="bg-white p-4 rounded-lg">
                      <p className="text-sm text-muted-foreground">
                        <span className="font-semibold text-foreground">NU berdiri sejak:</span> 31 Januari 1926
                      </p>
                    </div>
                    <div className="bg-white p-4 rounded-lg">
                      <p className="text-sm text-muted-foreground">
                        <span className="font-semibold text-foreground">Ajaran:</span> Ahlussunnah Wal Jamaah
                      </p>
                    </div>
                    <div className="bg-white p-4 rounded-lg">
                      <p className="text-sm text-muted-foreground">
                        <span className="font-semibold text-foreground">Komitmen:</span> Islam Rahmatan Lil
                        'Alamin (Islam Rahmat bagi Seluruh Alam)
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Values Section */}
            <section className="mb-16">
              <h2 className="text-3xl font-bold text-primary mb-8 text-center">Nilai-Nilai Inti Ansor</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {values.map((value, index) => {
                  const Icon = value.icon
                  return (
                    <Card key={index} className="border-primary/20 hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                          <Icon className="text-primary" size={24} />
                        </div>
                        <CardTitle className="text-primary">{value.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </section>

            {/* Mission & Vision Section */}
            <section className="mb-16 bg-secondary/30 rounded-lg p-8 lg:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold text-primary mb-4 flex items-center gap-2">
                    <Target size={24} />
                    Visi Kami
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Menjadi gerakan pemuda yang solid, progresif, dan berdedikasi dalam mengamalkan nilai-nilai Islam
                    menurut pandangan Ahlussunnah Wal Jamaah untuk kemajuan bangsa dan negara.
                  </p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>Membentuk kader-kader muda yang berkompeten dan berakhlak mulia</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>Berkontribusi aktif dalam pembangunan nasional</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>Menjaga eksistensi nilai-nilai Islam tradisional yang modern</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-primary mb-4 flex items-center gap-2">
                    <BookOpen size={24} />
                    Misi Kami
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Menggerakkan pemuda untuk berkhidmah kepada agama, bangsa, dan negara dengan cara-cara yang
                    terstruktur, efektif, dan berkelanjutan.
                  </p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>Melakukan dakwah dan pendidikan Islam berkualitas</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>Memberdayakan ekonomi melalui kemandirian anggota</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>Berpartisipasi aktif dalam kegiatan sosial dan kemanusiaan</span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* E-Commerce Platform Section */}
            <section className="mb-16">
              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle className="text-primary text-2xl">Platform E-Commerce Ansor NU</CardTitle>
                  <CardDescription className="text-base">
                    Inisiatif Kemandirian Ekonomi Organisasi
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Platform e-commerce ini adalah salah satu inisiatif Gerakan Pemuda Ansor untuk mendukung kemandirian
                    ekonomi organisasi. Melalui penjualan produk resmi yang berkualitas, kami bertujuan untuk:
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
                      <h4 className="font-semibold text-foreground mb-2">Mendukung Organisasi</h4>
                      <p className="text-sm text-muted-foreground">
                        Setiap penjualan berkontribusi langsung pada Dana Kemandirian Ansor untuk kegiatan organisasi dan
                        program-program sosial.
                      </p>
                    </div>
                    <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
                      <h4 className="font-semibold text-foreground mb-2">Mempromosikan Brand</h4>
                      <p className="text-sm text-muted-foreground">
                        Produk berkualitas tinggi dengan identitas Ansor NU memperkuat citra organisasi di masyarakat luas.
                      </p>
                    </div>
                    <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
                      <h4 className="font-semibold text-foreground mb-2">Pemberdayaan Anggota</h4>
                      <p className="text-sm text-muted-foreground">
                        Memberikan kesempatan kepada anggota untuk berpartisipasi dalam wirausaha dan meningkatkan
                        keterampilan bisnis.
                      </p>
                    </div>
                    <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
                      <h4 className="font-semibold text-foreground mb-2">Jangkauan Pasar</h4>
                      <p className="text-sm text-muted-foreground">
                        Melalui platform digital, produk Ansor NU dapat diakses oleh masyarakat di seluruh Indonesia dengan
                        mudah.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Contact Section */}
            <section className="text-center">
              <h2 className="text-3xl font-bold text-primary mb-4">Hubungi Kami</h2>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Tertarik untuk tahu lebih lanjut tentang Gerakan Pemuda Ansor atau memiliki pertanyaan tentang platform
                ini?
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="text-base text-foreground">Email</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-primary font-semibold">info@ansor-nu.org</p>
                  </CardContent>
                </Card>

                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="text-base text-foreground">Telepon</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-primary font-semibold">(021) 123-4567</p>
                  </CardContent>
                </Card>

                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="text-base text-foreground">WhatsApp</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-primary font-semibold">+62 812-3456-7890</p>
                  </CardContent>
                </Card>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/products">
                  <Button size="lg" className="bg-primary hover:bg-primary/90">
                    Belanja Produk
                  </Button>
                </Link>
                <a
                  href="mailto:info@ansor-nu.org"
                  className="block"
                >
                  <Button size="lg" variant="outline">
                    Hubungi Kami
                  </Button>
                </a>
              </div>
            </section>
          </div>
        </div>

        <Footer />
      </main>
    </>
  )
}
